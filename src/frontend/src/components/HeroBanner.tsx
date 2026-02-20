export default function HeroBanner() {
  return (
    <div className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
      <img
        src="/assets/generated/hero-banner.dim_1200x400.png"
        alt="Mithai Mahal - Traditional Indian Sweets"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-deep-red/80 via-saffron/60 to-transparent flex items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-4 drop-shadow-lg">
              Welcome to Mithai Mahal
            </h2>
            <p className="text-lg md:text-xl font-body text-white/95 mb-6 drop-shadow-md">
              Experience the authentic taste of traditional Indian sweets and delicious cuisines
            </p>
            <a
              href="#sweets"
              className="inline-block bg-gold hover:bg-gold/90 text-deep-red font-body font-semibold px-8 py-3 rounded-full shadow-lg transition-all hover:scale-105"
            >
              Explore Our Menu
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
