import StepAccordion from "./component/StepAccordion";
import CartSummary from "./component/CartSummary/CartSummary";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50/50 p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <header className="mb-8">
          <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900">
            Let's get started!
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Build your custom home security bundle in a few easy steps.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <StepAccordion />
          </div>
          <div>
            <CartSummary />
          </div>
        </div>
      </div>
    </div>
  );
}
