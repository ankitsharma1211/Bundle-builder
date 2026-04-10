import ProductCard from "./ProductCard";

export default function ProductGrid({ products, onAdd, loading }) {
  // Show loading skeletons if products are still loading
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="bg-gray-100 p-2 rounded animate-pulse">
            <div className="h-40 bg-gray-300 mb-2"></div>
            <div className="h-4 bg-gray-300 mb-1"></div>
            <div className="h-4 bg-gray-300"></div>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAdd={onAdd} />
      ))}
    </div>
  );
}
