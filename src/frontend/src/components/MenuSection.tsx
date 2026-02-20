import MenuItem from './MenuItem';
import type { MenuItem as MenuItemType } from '../data/menuData';

interface MenuSectionProps {
  title: string;
  description: string;
  items: MenuItemType[];
}

export default function MenuSection({ title, description, items }: MenuSectionProps) {
  const sectionId = title.toLowerCase().replace(/\s+/g, '-');
  
  return (
    <section id={sectionId} className="scroll-mt-24">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-deep-red mb-3">
          {title}
        </h2>
        <p className="text-lg font-body text-muted-foreground max-w-2xl mx-auto">
          {description}
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-saffron via-gold to-terracotta mx-auto mt-4 rounded-full" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((item) => (
          <MenuItem key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
