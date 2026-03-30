import { useContext } from "react";
import { FormContext } from "../context/FormContext";
import { Box } from "@mui/material";


const Step2 = () => {
  const { state, dispatch } = useContext(FormContext)!;

  return (
    <Box>
      <h2 className="text-xl mb-4">Address</h2>

      <input
        style={{marginRight:10,marginBottom:10}}
        placeholder="Address"
        value={state.data.address}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_FIELD",
            field: "address",
            value: e.target.value,
          })
        }
      />

      <input
        className="border p-2 w-full mb-3"
        placeholder="City"
        value={state.data.city}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_FIELD",
            field: "city",
            value: e.target.value,
          })
        }
      />

      <Box sx={{display:"flex", gap:"10px"}} >
        <button
          className="bg-gray-400 text-white px-4 py-2"
          onClick={() => dispatch({ type: "PREVIOUS_STEP" })}
        >
          Back
        </button>

        <button
          className="bg-blue-500 text-white px-4 py-2"
          onClick={() => dispatch({ type: "NEXT_STEP" })}
        >
          Next
        </button>
      </Box>
    </Box>
  );
};

export default Step2;