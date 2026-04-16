import { useState, useMemo } from 'react';
import Layout from '../components/Layout';
import FilterSection from '../components/FilterSection';
import ProductGrid from '../components/ProductGrid';
import { products } from '../data/mockData';

/**
 * Home
 *
 * Page component that assembles Layout, FilterSection, and ProductGrid.
 * Manages states for filtering products by search title, category, and price level.
 */
export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [activePrice, setActivePrice] = useState(null);

  // Filter products based on search, category and price criteria
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesCategory =
        activeCategory === 'all' || product.category === activeCategory;
      const matchesPrice = activePrice
        ? product.priceLevel === activePrice
        : true;

      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [searchQuery, activeCategory, activePrice, products]);

  return (
    <Layout>
      <FilterSection
        searchQuery={searchQuery}
        onSearch={setSearchQuery}
        activeCategory={activeCategory}
        onCategory={setActiveCategory}
        activePrice={activePrice}
        onPrice={setActivePrice}
      />
      <ProductGrid products={filteredProducts} />
    </Layout>
  );
}
