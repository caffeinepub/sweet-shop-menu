import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, Leaf, Award, Info } from 'lucide-react';

export default function HealthAndIngredients() {
  return (
    <section id="health-ingredients" className="scroll-mt-24">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-deep-red mb-3">
          Health & Ingredients
        </h2>
        <p className="text-lg font-body text-muted-foreground max-w-2xl mx-auto">
          Quality you can trust, transparency you deserve
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-saffron via-gold to-terracotta mx-auto mt-4 rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Ingredient Transparency */}
        <Card className="border-2 hover:border-gold/50 transition-colors">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-green-100 to-green-50 rounded-full flex items-center justify-center">
              <Info className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-lg font-display font-bold text-deep-red mb-2">
              Ingredient Transparency
            </h3>
            <p className="text-sm text-muted-foreground font-body">
              Complete disclosure of all ingredients used in our sweets
            </p>
          </CardContent>
        </Card>

        {/* Calorie Information */}
        <Card className="border-2 hover:border-gold/50 transition-colors">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-100 to-blue-50 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-display font-bold text-deep-red mb-2">
              Calorie Information
            </h3>
            <p className="text-sm text-muted-foreground font-body">
              Detailed nutritional information available for all products
            </p>
          </CardContent>
        </Card>

        {/* No Preservatives */}
        <Card className="border-2 hover:border-gold/50 transition-colors">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-full flex items-center justify-center">
              <Leaf className="w-8 h-8 text-emerald-600" />
            </div>
            <h3 className="text-lg font-display font-bold text-deep-red mb-2">
              No Added Preservatives
            </h3>
            <p className="text-sm text-muted-foreground font-body">
              Fresh sweets made daily without artificial preservatives
            </p>
            <Badge className="mt-3 bg-gradient-to-r from-emerald-500 to-green-500 text-white border-0">
              100% Natural
            </Badge>
          </CardContent>
        </Card>

        {/* FSSAI Certified */}
        <Card className="border-2 hover:border-gold/50 transition-colors">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-amber-100 to-amber-50 rounded-full flex items-center justify-center">
              <Award className="w-8 h-8 text-amber-600" />
            </div>
            <h3 className="text-lg font-display font-bold text-deep-red mb-2">
              FSSAI Certified
            </h3>
            <p className="text-sm text-muted-foreground font-body">
              Certified by Food Safety and Standards Authority of India
            </p>
            <Badge className="mt-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0">
              Certified
            </Badge>
          </CardContent>
        </Card>
      </div>

      {/* Additional Trust Information */}
      <Card className="mt-6 border-2 bg-gradient-to-r from-green-50 to-emerald-50">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-1">
              <h3 className="text-xl font-display font-bold text-deep-red mb-2">
                Our Commitment to Quality
              </h3>
              <p className="text-muted-foreground font-body">
                We believe in complete transparency about what goes into our sweets. All our products are made with premium ingredients, 
                following traditional recipes while maintaining the highest standards of hygiene and food safety. We provide detailed 
                ingredient lists and nutritional information to help you make informed choices.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
