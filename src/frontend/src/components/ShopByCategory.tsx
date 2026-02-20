import { categoryData } from '../data/categoryData';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ShopByCategory() {
  return (
    <section id="shop-by-category" className="scroll-mt-24">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-deep-red mb-3">
          Shop by Category
        </h2>
        <p className="text-lg font-body text-muted-foreground max-w-2xl mx-auto">
          Explore our diverse collection of traditional sweets organized by type
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-saffron via-gold to-terracotta mx-auto mt-4 rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categoryData.map((category) => (
          <Card 
            key={category.id}
            className="group hover:shadow-warm-lg transition-all duration-300 cursor-pointer border-2 hover:border-gold/50"
          >
            <CardHeader className="pb-4">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <img
                    src={category.thumbnail}
                    alt={`${category.name} category`}
                    className="w-20 h-20 object-cover rounded-lg shadow-md group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-xl font-display text-deep-red group-hover:text-saffron transition-colors">
                    {category.name}
                  </CardTitle>
                  <CardDescription className="mt-2 font-body">
                    {category.description}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {category.examples.map((example, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-3 py-1 bg-gradient-to-r from-saffron/10 to-gold/10 text-deep-red rounded-full font-body border border-gold/20"
                  >
                    {example}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
