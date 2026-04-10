export default function BundleSummary({ bundle, onRemove, onClear }) {
  // Max items for bundle is 6, show progress bar
  const maxItems = 6;
  // Calculate progress percentage
  const progress = (bundle.length / maxItems) * 100;
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white p-4 shadow-lg">
      <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
        <div
          className="bg-blue-500 h-2 rounded-full"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <h3 className="text-lg font-bold mb-4">{bundle.length} items selected</h3>
      <button onClick={onClear} className="text-red-500 text-xs mb-4">
        Clear All
      </button>

      <div className="flex gap-4 overflow-x-auto">
        {bundle.map((product) => (
          <div key={product.id} className="bg-gray-100 p-2 rounded">
            <p className="text-xs">{product.title}</p>
            <button
              onClick={() => onRemove(product.id)}
              className="text-red-500 text-xs"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
