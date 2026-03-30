import { useContext } from "react";
import { FormContext } from "../context/FormContext";
import { Box } from "@mui/material";


const Step3 = () => {
  const { state, dispatch } = useContext(FormContext)!;

  const handleSubmit = () => {
    alert("Form Submitted!");
    console.log(state.data);
  };

  return (
    <Box>
      <h2 className="text-xl mb-4">Review</h2>

      <Box className="mb-4">
        <p><strong>Name:</strong> {state.data.name}</p>
        <p><strong>Email:</strong> {state.data.email}</p>
        <p><strong>Address:</strong> {state.data.address}</p>
        <p><strong>City:</strong> {state.data.city}</p>
      </Box>

      <Box sx={{display:"flex",gap:"10px"}}>
        <button
          className="bg-gray-400 text-white px-4 py-2"
          onClick={() => dispatch({ type: "PREVIOUS_STEP" })}
        >
          Back
        </button>

        <button
          className="bg-green-500 text-white px-4 py-2"
          onClick={handleSubmit}
        >
          Submit
        </button>
      </Box>
    </Box>
  );
};

export default Step3;