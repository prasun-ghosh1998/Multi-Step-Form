import { createContext, useReducer, } from "react";
import { formReducer, initialState, type Action, type FormState } from "./FormReducer";


interface ContextType {
  state: FormState;
  dispatch: React.Dispatch<Action>;
}

export const FormContext = createContext<ContextType | null>(null);

export const FormProvider = ({ children }:any) => {
  const [state, dispatch] = useReducer(formReducer, initialState);

  return (
    <FormContext.Provider value={{ state, dispatch }}>
      {children}
    </FormContext.Provider>
  );
};