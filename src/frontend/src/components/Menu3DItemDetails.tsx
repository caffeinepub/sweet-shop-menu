import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { MenuItem } from '../data/menuData';

interface Menu3DItemDetailsProps {
  item: MenuItem | null;
}

export default function Menu3DItemDetails({ item }: Menu3DItemDetailsProps) {
  if (!item) return null;

  return (
    <div className="absolute top-4 right-4 w-80 z-10 pointer-events-none">
      <Card className="border-2 border-gold/40 shadow-warm backdrop-blur-sm bg-background/95">
        <CardHeader className="bg-gradient-to-br from-background to-gold/10">
          <div className="flex items-start justify-between gap-2">
            <CardTitle className="text-xl font-display text-deep-red">
              {item.name}
            </CardTitle>
            <Badge variant="secondary" className="bg-saffron/20 text-deep-red border-gold">
              {item.specialty}
            </Badge>
          </div>
          <CardDescription className="font-body text-base mt-2">
            {item.description}
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-4">
          <div className="aspect-[4/3] overflow-hidden rounded-md border-2 border-gold/20">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
