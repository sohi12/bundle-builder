import logo from "../../assets/logo.png";

export default function CartFooter({
  subtotal = 0,
  totalSavings = 0,
  hasItems,
}) {
  const originalTotal = subtotal + totalSavings;

  return (
    <div className="pt-2 border-t border-gray-200/60">
      <div className="flex justify-between items-end mb-3">
        <img
          src={logo}
          alt="100% Wyze satisfaction guarantee"
          className="w-16 h-16 object-contain"
        />

        <div className="text-right">
          <div className="inline-block bg-[#5c3ce2] text-white text-[10px] font-bold px-2 py-0.5 rounded-md mb-1">
            as low as $19.19/mo
          </div>
          <div className="flex items-baseline justify-end gap-2">
            {totalSavings > 0 && (
              <span className="text-sm text-gray-400 font-bold line-through">
                ${originalTotal.toFixed(2)}
              </span>
            )}
            <span className="text-3xl font-black text-[#5c3ce2]">
              ${subtotal.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {totalSavings > 0 && (
        <p className="text-xs font-extrabold text-emerald-600 text-center mb-4">
          Congrats! You're saving ${totalSavings.toFixed(2)} on your security
          bundle!
        </p>
      )}

      <button
        disabled={!hasItems}
        className={`w-full py-4 rounded-xl font-black text-base transition shadow-md ${
          !hasItems
            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
            : "bg-[#5c3ce2] hover:bg-[#4b2ecc] text-white shadow-indigo-200"
        }`}
      >
        Checkout
      </button>

      <div className="text-center mt-3">
        <button className="text-xs font-bold text-gray-500 underline hover:text-gray-800">
          Save my system for later
        </button>
      </div>
    </div>
  );
}
