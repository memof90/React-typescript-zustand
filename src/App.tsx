import { ToastContainer } from 'react-toastify';
import { PatientForm, PatientList } from './components/Patients';

function App() {

  return (
    <>
      <div className="container mx-auto mt-20">
        <h1 className="font-bold text-5xl text-center md:2/3 md:mx-auto">
          Monitoring of patients {''}
          <span className="text-indigo-700">veterinarian</span>
        </h1>

        <div className="mt-12 md:flex">
            <PatientForm />
            <PatientList />
        </div>
      </div>
      <ToastContainer />
    </>
  )
}

export default App
