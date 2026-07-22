import { useBundle } from "../context/BundleContext";

export default function ProductCard({ product }) {
  const { addToBundle, decreaseQuantity, selectedItems } = useBundle();

  // الحصول على بيانات المنتج المختار وكميته من الـ Context
  const selectedItem = selectedItems[product.id];
  const quantity = selectedItem ? selectedItem.quantity : 0;

  return (
    <div className="border border-gray-200 rounded-2xl p-4 bg-white shadow-2xs hover:shadow-md transition flex flex-col justify-between">
      <div>
        {/* الصورة والخصم */}
        <div className="relative mb-3 h-36 bg-gray-50 rounded-xl overflow-hidden flex items-center justify-center p-2">
          {product.discount && (
            <span className="absolute top-2 left-2 z-10 bg-indigo-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
              {product.discount}
            </span>
          )}
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-contain hover:scale-105 transition duration-300"
          />
        </div>

        {/* العنوان والوصف */}
        <h3 className="font-bold text-gray-900 text-sm mb-1">
          {product.title}
        </h3>
        {product.description && (
          <p className="text-gray-500 text-xs mb-3 line-clamp-2">
            {product.description}
          </p>
        )}
      </div>

      <div>
        {/* السعر */}
        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-base font-extrabold text-gray-900">
            {product.isFree ? "FREE" : `$${product.price}`}
          </span>
          {product.originalPrice > 0 && (
            <span className="text-xs text-gray-400 line-through">
              ${product.originalPrice}
            </span>
          )}
        </div>

        {/* أزرار الإضافة والتحكم في الكمية */}
        {quantity === 0 ? (
          <button
            onClick={() => addToBundle(product)}
            className="w-full py-2 px-3 rounded-xl text-xs font-bold bg-indigo-50 text-indigo-700 hover:bg-indigo-600 hover:text-white border border-indigo-100 transition"
          >
            Add to Bundle
          </button>
        ) : (
          <div className="flex items-center justify-between bg-indigo-50 border border-indigo-200 rounded-xl p-1">
            <button
              onClick={() => decreaseQuantity(product.id)}
              className="w-8 h-8 flex items-center justify-center font-bold text-indigo-700 hover:bg-white rounded-lg transition text-sm"
            >
              −
            </button>
            <span className="text-xs font-bold text-indigo-950">
              {quantity} in bundle
            </span>
            <button
              onClick={() => addToBundle(product)}
              className="w-8 h-8 flex items-center justify-center font-bold text-indigo-700 hover:bg-white rounded-lg transition text-sm"
            >
              +
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
