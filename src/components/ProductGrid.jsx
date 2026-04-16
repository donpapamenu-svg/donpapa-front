import ProductCard from './ProductCard';

/**
 * ProductGrid
 *
 * Container that maps an array of product data to ProductCard components.
 * Displays a fallback message if no products match the current filters.
 *
 * Props:
 *  - products {array} - List of products to render
 */
export default function ProductGrid({ products }) {
  if (!products || products.length === 0) {
    return (
      <div className="flex justify-center items-center h-48 border border-outline-variant/30 text-outline uppercase font-label tracking-widest text-xs">
        No signatures found matching your criteria.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-12">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
