// import React from "react";

export default function CartItem({ item, addToBundle, decreaseQuantity }) {
  return (
    <div className="flex items-center justify-between bg-white p-2.5 rounded-xl border border-gray-100 shadow-2xs">
      <div className="flex items-center gap-2.5">
        <img
          src={item.image}
          alt={item.title}
          className="w-10 h-10 object-contain rounded bg-gray-50"
        />
        <h4 className="text-xs font-bold text-gray-800 line-clamp-1">
          {item.title}
        </h4>
      </div>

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
  );
}
