import { useState } from 'react';
import HeroBanner from '../components/HeroBanner';
import MenuSection from '../components/MenuSection';
import Menu3DView from '../components/Menu3DView';
import ShopByCategory from '../components/ShopByCategory';
import ShopByOccasion from '../components/ShopByOccasion';
import BestSellers from '../components/BestSellers';
import CustomizeBox from '../components/CustomizeBox';
import RegionalSpecials from '../components/RegionalSpecials';
import HealthAndIngredients from '../components/HealthAndIngredients';
import OffersAndCombos from '../components/OffersAndCombos';
import Layout from '../components/Layout';
import { menuData } from '../data/menuData';
import { useOrders, useReviews } from '../hooks/useQueries';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { AlertCircle, Grid3x3, Box } from 'lucide-react';

export default function HomePage() {
  const [viewMode, setViewMode] = useState<'2d' | '3d'>('2d');
  const { data: orders, isLoading: ordersLoading, error: ordersError } = useOrders();
  const { data: reviews, isLoading: reviewsLoading, error: reviewsError } = useReviews();

  // Show loading state while backend data is being fetched
  if (ordersLoading || reviewsLoading) {
    return (
      <Layout>
        <HeroBanner />
        <main className="container mx-auto px-4 py-12 space-y-16">
          <div className="space-y-4">
            <Skeleton className="h-8 w-64" />
            <Skeleton className="h-4 w-96" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-64 w-full" />
              ))}
            </div>
          </div>
        </main>
      </Layout>
    );
  }

  // Show error state if backend calls fail
  if (ordersError || reviewsError) {
    return (
      <Layout>
        <HeroBanner />
        <main className="container mx-auto px-4 py-12">
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
              Failed to load data from the backend. Please try refreshing the page.
            </AlertDescription>
          </Alert>
        </main>
      </Layout>
    );
  }

  // Get all menu items for 3D view
  const allMenuItems = menuData.flatMap(category => category.items);

  return (
    <Layout>
      <HeroBanner />
      <main className="container mx-auto px-4 py-12 space-y-16">
        {/* New Shopping Sections */}
        <ShopByCategory />
        <ShopByOccasion />
        <BestSellers />
        <CustomizeBox />
        <RegionalSpecials />
        <HealthAndIngredients />
        <OffersAndCombos />

        {/* Existing Menu Section with View Toggle */}
        <div className="border-t-2 border-gold/20 pt-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-deep-red mb-3">
              Our Complete Menu
            </h2>
            <p className="text-lg font-body text-muted-foreground max-w-2xl mx-auto">
              Browse our full collection in your preferred view
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-saffron via-gold to-terracotta mx-auto mt-4 rounded-full" />
          </div>

          {/* View toggle */}
          <div className="flex justify-center items-center gap-4 mb-12">
            <div className="inline-flex rounded-lg border-2 border-gold/30 p-1 bg-muted/50">
              <Button
                variant={viewMode === '2d' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('2d')}
                className={viewMode === '2d' ? 'bg-gradient-to-r from-saffron to-gold text-white' : ''}
              >
                <Grid3x3 className="w-4 h-4 mr-2" />
                Grid View
              </Button>
              <Button
                variant={viewMode === '3d' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setViewMode('3d')}
                className={viewMode === '3d' ? 'bg-gradient-to-r from-saffron to-gold text-white' : ''}
              >
                <Box className="w-4 h-4 mr-2" />
                3D View
              </Button>
            </div>
          </div>

          {/* Conditional rendering based on view mode */}
          {viewMode === '3d' ? (
            <section className="scroll-mt-24">
              <Menu3DView items={allMenuItems} />
            </section>
          ) : (
            <>
              {menuData.map((category) => (
                <MenuSection
                  key={category.id}
                  title={category.title}
                  description={category.description}
                  items={category.items}
                />
              ))}
            </>
          )}
        </div>
        
        {/* Display orders and reviews count for verification */}
        {(orders && orders.length > 0) || (reviews && reviews.length > 0) ? (
          <div className="text-center text-muted-foreground text-sm">
            {orders && orders.length > 0 && <p>Total Orders: {orders.length}</p>}
            {reviews && reviews.length > 0 && <p>Total Reviews: {reviews.length}</p>}
          </div>
        ) : null}
      </main>
    </Layout>
  );
}
