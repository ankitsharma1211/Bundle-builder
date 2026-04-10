export default function ProductCard({ product, onAdd }) {
  // Get first image of product
  const image = product.images.edges[0]?.node.src;
  return (
    <div className="bg-white p-4 rounded shadow">
      {image && (
        <img
          src={image}
          alt={product.title}
          className="w-full h-48 object-cover mb-4"
        />
      )}
      <h2 className="text-lg font-bold">{product.title}</h2>

      <button
        onClick={() => onAdd(product)}
        className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
      >
        Add
      </button>
    </div>
  );
}
