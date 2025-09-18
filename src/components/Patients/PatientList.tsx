import { PatienDetails } from ".";
import { usePatientStore } from "../../store/store";

const PatientList = () => {
  const patients = usePatientStore((state) => state.patients);

  return (
    <div className="md:w-1/2 lg:3/5 md:h-screen overflow-y-scroll">
      {patients.length ? (
        <>
          <h2 className="font-balck text-3xl text-center"> List of patients</h2>
          <p className="text-xl mt-5 mb-10 text-center">
            Manage yours {''}
            <span className="text-indigo-600 font-bold">
              Patients and Meetings.
            </span>
          </p>
          {patients.map( patient => (
            <PatienDetails 
              key={patient.id}
              patient={patient}
            />
          ))}
        </>
      ) : (
        <>
          <h2 className="font-black text-3xl text-center">Without Patients</h2>
          <p className="text-xl mt-5 mb-10 text-center">
            You Will start Add Patients! {""}
            <span className="text-indigo-600 font-bold">
              And appear To here.
            </span>
          </p>
        </>
      )}
    </div>
  );
};

export default PatientList;
