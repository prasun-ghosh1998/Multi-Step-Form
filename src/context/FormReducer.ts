export interface FormState {
  step: number;
  data: {
    name: string;
    email: string;
    address: string;
    city: string;
  };
}

export type Action =
  | { type: "NEXT_STEP" }
  | { type: "PREVIOUS_STEP" }
  | { type: "UPDATE_FIELD"; field: string; value: string };

export const initialState: FormState = {
  step: 1,
  data: {
    name: "",
    email: "",
    address: "",
    city: "",
  },
};

export const formReducer = (state: FormState, action: Action): FormState => {
  switch (action.type) {
    case "NEXT_STEP":
      return { ...state, step: state.step + 1 };

    case "PREVIOUS_STEP":
      return { ...state, step: state.step - 1 };

    case "UPDATE_FIELD":
      return {
        ...state,
        data: {
          ...state.data,
          [action.field]: action.value,
        },
      };

    default:
      return state;
  }
};