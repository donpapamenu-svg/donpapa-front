/**
 * ProductCard
 *
 * Renders an individual product, replicating the exact HTML/Tailwind structure
 * with grayscale hover effects, carousel UI, and typography.
 *
 * Props:
 *  - product {object} - The product data to display
 */
export default function ProductCard({ product }) {
  // Helper to generate the little horizontal bars for the carousel UI
  const renderCarouselDots = () => {
    return Array.from({ length: product.carouselTotal }).map((_, index) => {
      const isActive = index + 1 === product.carouselCurrent;
      return (
        <span
          key={index}
          className={`w-6 h-[1px] ${isActive ? 'bg-white' : 'bg-white/20'}`}
        />
      );
    });
  };

  // Format current/total into "01 / 03"
  const formattedCurrent = String(product.carouselCurrent).padStart(2, '0');
  const formattedTotal = String(product.carouselTotal).padStart(2, '0');

  return (
    <article
      id={`product-${product.id}`}
      className="group bg-transparent border border-outline-variant/30 hover:border-primary/30 transition-all duration-500"
    >
      {/* Carousel Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-surface-container-lowest">
        <img
          alt={product.imageAlt}
          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-100 group-hover:scale-105"
          data-alt={product.imageAlt}
          src={product.image}
        />
        
        {/* Integrated Carousel UI */}
        <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="flex gap-2">{renderCarouselDots()}</div>
          <span className="font-label text-[8px] uppercase tracking-widest text-white/70">
            {formattedCurrent} / {formattedTotal}
          </span>
        </div>

        {/* Special Badge (optional) */}
        {product.badge && (
          <div className="absolute top-0 right-0">
            <span className="bg-primary px-4 py-2 text-white font-label text-[9px] uppercase tracking-widest">
              {product.badge}
            </span>
          </div>
        )}
      </div>

      {/* Details */}
      <div className="p-8 space-y-6">
        <div className="space-y-2">
          <div className="flex justify-between items-start gap-4">
            <h3 className="font-headline text-2xl font-light tracking-tight uppercase leading-none">
              {product.title}
            </h3>
            <span className="font-headline text-primary font-bold text-lg">
              ${product.price}
            </span>
          </div>
          <p className="text-on-surface-variant text-sm leading-relaxed font-body italic opacity-80">
            {product.description}
          </p>
        </div>
        
        {/* Button */}
        <button className="group/btn relative w-full py-4 text-white font-label text-[10px] uppercase tracking-[0.4em] overflow-hidden border border-outline-variant hover:border-primary transition-colors">
          <span className="relative z-10">Explore Details</span>
          <div className="absolute inset-0 bg-primary translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
        </button>
      </div>
    </article>
  );
}
