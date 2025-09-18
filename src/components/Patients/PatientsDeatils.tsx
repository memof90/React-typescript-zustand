import { toast } from "react-toastify";
import { usePatientStore } from "../../store/store";
import { Patient } from "../../types";
import PatientsDetailsItem from "./PatientsDetailsItem";

type PatientsDetailsProps = {
  patient: Patient;
};

const PatientsDeatils = ({ patient }: PatientsDetailsProps) => {
  const deletePatient = usePatientStore((state) => state.deletePatient);
  const editPatient = usePatientStore((state) => state.getPatientById);

  const handleClick = () => {
    deletePatient(patient.id);
    toast.error("Patient Remove succesfull!", {
      theme: "dark",
    });
  };

  return (
    <div className="mx-5 my-10 px-5 py-10 bg-white shadow-md rounded-xl">
      <PatientsDetailsItem data={patient.id} label="ID" />
      <PatientsDetailsItem data={patient.name} label="Name" />
      <PatientsDetailsItem data={patient.caretaker} label="Caretaker" />
      <PatientsDetailsItem data={patient.email} label="Email" />
      <PatientsDetailsItem data={patient.date.toString()} label="Date" />
      <PatientsDetailsItem data={patient.symptoms} label="Symptoms" />
      <div className="flex flex-col lg:flex-row gap-3 justify-between mt-10">
        <button
          type="button"
          className="py-2 px-10 bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase rounded-lg"
          onClick={() => editPatient(patient.id)}
        >
          Edit
        </button>
        <button
          type="button"
          className="py-2 px-10 bg-red-600 hover:bg-red-700 text-white font-bold uppercase rounded-lg"
          onClick={handleClick}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default PatientsDeatils;
