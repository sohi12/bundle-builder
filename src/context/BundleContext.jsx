/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useContext } from "react";

const BundleContext = createContext();

export const BundleProvider = ({ children }) => {
  const [selectedItems, setSelectedItems] = useState({});

  // إضافة أو زيادة الكمية
  const addToBundle = (product) => {
    setSelectedItems((prev) => {
      const current = prev[product.id];
      const newQty = current ? current.quantity + 1 : 1;
      return { ...prev, [product.id]: { ...product, quantity: newQty } };
    });
  };

  const decreaseQuantity = (productId) => {
    setSelectedItems((prev) => {
      const current = prev[productId];
      if (!current) return prev;
      if (current.quantity === 1) {
        const copy = { ...prev };
        delete copy[productId];
        return copy;
      }
      return {
        ...prev,
        [productId]: { ...current, quantity: current.quantity - 1 },
      };
    });
  };

  const removeFromBundle = (productId) => {
    setSelectedItems((prev) => {
      const copy = { ...prev };
      delete copy[productId];
      return copy;
    });
  };

  const itemsArray = Object.values(selectedItems);
  const subtotal = itemsArray.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const originalSubtotal = itemsArray.reduce(
    (sum, item) => sum + (item.originalPrice || item.price) * item.quantity,
    0,
  );
  const totalSavings = originalSubtotal - subtotal;

  return (
    <BundleContext.Provider
      value={{
        selectedItems,
        itemsArray,
        addToBundle,
        decreaseQuantity,
        removeFromBundle,
        subtotal,
        totalSavings,
      }}
    >
      {children}
    </BundleContext.Provider>
  );
};

export const useBundle = () => useContext(BundleContext);
