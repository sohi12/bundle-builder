import { useBundle } from "../../context/BundleContext";
import CartItem from "./CartItem";
import CartFooter from "./CartFooter";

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
                  <CartItem
                    key={item.id}
                    item={item}
                    addToBundle={addToBundle}
                    decreaseQuantity={decreaseQuantity}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <CartFooter
        subtotal={subtotal}
        totalSavings={totalSavings}
        hasItems={itemsArray.length > 0}
      />
    </div>
  );
}
