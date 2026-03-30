import { useContext } from "react";
import { FormContext } from "../context/FormContext";

const steps = ["Personal Info", "Address", "Review"];

const Stepper = () => {
  const context = useContext(FormContext);
  if (!context) return null;

  const { state } = context;

  return (
    <div className="flex items-center justify-between mb-6">
      {steps.map((label, index) => {
        const stepNumber = index + 1;
        const isActive = state.step === stepNumber;
        const isCompleted = state.step > stepNumber;

        return (
          <div key={index} className="flex-1 flex items-center">
            
            <div
              className={`w-10 h-10 flex items-center justify-center rounded-full border-2
              ${
                isCompleted
                  ? "bg-green-500 text-white border-green-500"
                  : isActive
                  ? "border-blue-500 text-blue-500"
                  : "border-gray-300 text-gray-400"
              }`}
            >
              {stepNumber}
            </div>

            <span
              className={`ml-2 text-sm ${
                isActive ? "text-blue-500 font-semibold" : "text-gray-500"
              }`}
            >
              {label}
            </span>

            {index < steps.length - 1 && (
              <div
                className={`flex-1 h-1 mx-4
                ${isCompleted ? "bg-green-500" : "bg-gray-300"}`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Stepper;