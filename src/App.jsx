import { useEffect, useState } from "react";
import { fetchProducts } from "./services/shopify";
import ProductGrid from "./components/ProductGrid";
import BundleSummary from "./components/BundleSummary";
// Main App component that fetches products and manages bundle state
export default function App() {
  // State for products, bundle, and loading status
  const [products, setProducts] = useState([]);
  // Bundle is an array of selected products
  const [bundle, setBundle] = useState([]);
  // Loading state to show skeletons while fetching products
  const [loading, setLoading] = useState(true);
  // Fetch products from Shopify API on component mount
  useEffect(() => {
    fetchProducts().then((data) => {
      setProducts(data);
      setLoading(false);
    });
  }, []);
  // Function to add a product to the bundle
  const addToBundle = (product) => {
    setBundle((prev) => [...prev, product]);
  };
  // Function to remove a product from the bundle by ID
  const removeFromBundle = (productId) => {
    setBundle((prev) => prev.filter((p) => p.id !== productId));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-2xl font-bold mb-4">Build your own bundle</h1>
      <div className="flex gap-4">
        {loading ? (
          <p>Loading products...</p>
        ) : (
          <ProductGrid products={products} onAdd={addToBundle} />
        )}
        <BundleSummary
          bundle={bundle}
          onRemove={removeFromBundle}
          onClear={() => setBundle([])}
        />
      </div>
    </div>
  );
}
