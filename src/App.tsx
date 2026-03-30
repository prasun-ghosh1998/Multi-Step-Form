

import MultiStepForm from './pages/MultiStepForm'
import { FormProvider } from './context/FormContext'

function App() {

  return (
    <>
    <FormProvider>
      <MultiStepForm />
    </FormProvider>
    </>
  )
}

export default App
