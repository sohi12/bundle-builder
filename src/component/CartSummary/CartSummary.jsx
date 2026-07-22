import { useBundle } from "../../context/BundleContext";

import logo from "../../assets/logo.png";
import fast from "../../assets/fast.png";

export default function CartSummary() {
  const { itemsArray, addToBundle, decreaseQuantity, subtotal, totalSavings } =
    useBundle();

  const groupedItems = itemsArray.reduce((acc, item) => {
    const cat = item.category || "OTHER";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(item);
    return acc;
  }, {});

  return (
    <div className="bg-indigo-50/40 border border-indigo-100 rounded-2xl p-5 shadow-xs sticky top-6">
      <div className="text-[10px] font-extrabold text-gray-400 tracking-wider mb-1">
        REVIEW
      </div>

      <h2 className="text-xl font-extrabold text-gray-900 mb-1">
        Your security system
      </h2>

      <p className="text-xs text-gray-500 mb-6">
        Review your personalized protection system designed to keep what matters
        most safe.
      </p>

      {itemsArray.length === 0 ? (
        <div className="py-8 text-center border-2 border-dashed border-gray-200 rounded-xl bg-white/50 mb-6">
          <p className="text-xs font-bold text-gray-400">
            No devices selected yet
          </p>
        </div>
      ) : (
        <div className="space-y-6 mb-6">
          {Object.entries(groupedItems).map(([category, items]) => (
            <div key={category}>
              <h3 className="text-[11px] font-extrabold text-gray-400 tracking-wider mb-3 uppercase">
                {category}
              </h3>

              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between bg-white p-2.5 rounded-xl border border-gray-100 shadow-2xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-10 h-10 object-contain rounded bg-gray-50"
                      />

                      <div>
                        <h4 className="text-xs font-bold text-gray-800 line-clamp-1">
                          {item.title}
                        </h4>
                      </div>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3">
                      <div className="flex items-center bg-gray-100 rounded-lg p-1 gap-2">
                        <button
                          onClick={() => decreaseQuantity(item.id)}
                          className="w-5 h-5 flex items-center justify-center font-bold text-gray-600 hover:bg-white rounded transition text-xs"
                        >
                          −
                        </button>

                        <span className="text-xs font-bold text-gray-800">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() => addToBundle(item)}
                          className="w-5 h-5 flex items-center justify-center font-bold text-gray-600 hover:bg-white rounded transition text-xs"
                        >
                          +
                        </button>
                      </div>

                      {/* Price */}
                      <div className="text-right min-w-12.5">
                        {item.originalPrice && (
                          <div className="text-[10px] text-gray-400 line-through">
                            ${(item.originalPrice * item.quantity).toFixed(2)}
                          </div>
                        )}

                        <div className="text-xs font-extrabold text-indigo-600">
                          {item.isFree
                            ? "FREE"
                            : `$${(item.price * item.quantity).toFixed(2)}`}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pricing Footer */}
      <div className="border-t border-indigo-100 pt-4 space-y-3">
        {/* Fast Shipping */}
        <div className="flex justify-between items-center text-sm font-semibold text-gray-600">
          <div className="flex items-center gap-2">
            <img
              src={fast}
              alt="Fast Shipping"
              className="w-4 h-4 object-contain"
            />

            <span>Fast Shipping</span>
          </div>

          <span className="text-indigo-600 font-bold">FREE</span>
        </div>

        {/* Savings */}
        {totalSavings > 0 && (
          <div className="bg-emerald-50 text-emerald-700 text-xs font-bold py-2 px-3 rounded-lg flex items-center justify-center gap-2">
            <img src={logo} alt="Logo" className="w-5 h-5 object-contain" />

            <span>
              Congrats! You're saving ${totalSavings.toFixed(2)} on your
              security bundle!
            </span>
          </div>
        )}

        {/* Total */}
        <div className="flex justify-between items-baseline pt-2">
          <span className="text-sm font-bold text-gray-800">Total</span>

          <div className="text-right">
            {totalSavings > 0 && (
              <span className="text-xs text-gray-400 line-through mr-2">
                ${(subtotal + totalSavings).toFixed(2)}
              </span>
            )}

            <span className="text-2xl font-black text-indigo-600">
              ${subtotal.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Checkout */}
        <button
          disabled={itemsArray.length === 0}
          className={`w-full py-3.5 rounded-xl font-extrabold text-sm transition shadow-md ${
            itemsArray.length === 0
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200"
          }`}
        >
          Checkout
        </button>
      </div>
    </div>
  );
}
