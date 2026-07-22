import { useState } from "react";
import { stepsData } from "../data/products";
import ProductCard from "./ProductCard";
import { useBundle } from "../context/BundleContext";

export default function StepAccordion() {
  const [activeStep, setActiveStep] = useState(1);
  const { selectedItems } = useBundle();

  const getStepSelectedCount = (step) => {
    return step.products.reduce((acc, p) => {
      return acc + (selectedItems[p.id]?.quantity || 0);
    }, 0);
  };

  return (
    <div className="space-y-3">
      {stepsData.map((step) => {
        const isOpen = activeStep === step.id;
        const selectedCount = getStepSelectedCount(step);

        return (
          <div
            key={step.id}
            className={`border rounded-2xl transition-all duration-200 overflow-hidden bg-white ${
              isOpen ? "border-indigo-500 shadow-sm" : "border-gray-200"
            }`}
          >
            {/* Header */}
            <div className="px-4 pt-3 text-[10px] font-extrabold text-gray-400 tracking-wider">
              STEP {step.id} OF {stepsData.length}
            </div>

            <button
              onClick={() => setActiveStep(isOpen ? null : step.id)}
              className="w-full flex items-center justify-between px-4 pb-4 pt-1 text-left focus:outline-none"
            >
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center text-xs font-bold text-gray-700">
                  {step.id}
                </div>
                <h3 className="font-extrabold text-gray-900 text-sm md:text-base">
                  {step.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                {selectedCount > 0 && (
                  <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
                    {selectedCount} selected
                  </span>
                )}
                <span className="text-indigo-600 font-bold text-sm">
                  {isOpen ? "▲" : "▼"}
                </span>
              </div>
            </button>

            {/* Body */}
            {isOpen && (
              <div className="p-4 pt-0 border-t border-gray-100">
                <p className="text-xs text-gray-500 mb-4 mt-2">
                  {step.subtitle}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {step.products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
