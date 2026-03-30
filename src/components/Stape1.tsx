import { useContext } from "react";
import { FormContext } from "../context/FormContext";
import { Box } from "@mui/material";


const Step1 = () => {
  const { state, dispatch } = useContext(FormContext)!;

  return (
    <Box>
      <h2 className="text-xl mb-4">Personal Info</h2>

      <input
        style={{marginRight:10}}
        placeholder="Name"
        value={state.data.name}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_FIELD",
            field: "name",
            value: e.target.value,
          })
        }
      />

      <input
        style={{marginRight:10}}
        placeholder="Email"
        value={state.data.email}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_FIELD",
            field: "email",
            value: e.target.value,
          })
        }
      />

      <button
        className="bg-blue-500 text-white px-4 py-2"
        onClick={() => dispatch({ type: "NEXT_STEP" })}
      >
        Next
      </button>
    </Box>
  );
};

export default Step1;