import { useContext } from "react";
import { FormContext } from "../context/FormContext";
import Step1 from "../components/Stape1";
import Step2 from "../components/Stape2";
import Step3 from "../components/Stape3";


const MultiStepForm = () => {
  const { state } = useContext(FormContext)!;

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 border shadow">

      {state.step === 1 && <Step1 />}
      {state.step === 2 && <Step2 />}
      {state.step === 3 && <Step3 />}
      
    </div>
  );
};

export default MultiStepForm;