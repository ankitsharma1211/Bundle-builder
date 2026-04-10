import { useEffect, useState } from "react";
import { fetchProducts } from "./services/shopify";
import ProductGrid from "./components/ProductGrid";
import BundleSummary from "./components/BundleSummary";

export default function App() {
  const [products, setProducts] = useState([]);
  const [bundle, setBundle] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts().then((data) => {
      setProducts(data);
      setLoading(false);
    });
  }, []);

  const addToBundle = (product) => {
    setBundle((prev) => [...prev, product]);
  };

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
