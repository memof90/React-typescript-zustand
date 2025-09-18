import { create } from "zustand";
import { DraftPatient, Patient } from "../types";
import { v4 as uuidv4 } from "uuid";
import {devtools, persist } from "zustand/middleware";

type PatientState = {
  patients: Patient[];
  activeId: Patient["id"];
  addPatient: (data: DraftPatient) => void;
  deletePatient: (id: Patient["id"]) => void;
  getPatientById: (id: Patient["id"]) => void;
  updatePatient: (data: DraftPatient) => void;
};

export const usePatientStore = create<PatientState>()(
  devtools(
    persist((set) => ({
    patients: [],
    activeId: "",
    addPatient: (data) => {
      const createPatient = (patient: DraftPatient): Patient => {
        return { ...patient, id: uuidv4() };
      };

      set((state) => ({
        patients: [...state.patients, createPatient(data)],
      }));
    },
    deletePatient: (id) => {
      const removePatientById = (
        patient: Patient[],
        id: Patient["id"]
      ): Patient[] => {
        return patient.filter((patient) => patient.id !== id);
      };

      set((state) => ({
        patients: removePatientById(state.patients, id),
      }));
    },
    getPatientById(id) {
      set(() => ({
        activeId: id,
      }));
    },
    updatePatient: (data) => {
      set((state) => ({
        patients: state.patients.map((patient) =>
          patient.id === state.activeId
            ? { id: state.activeId, ...data }
            : patient
        ),
        activeId: ""
      }));
    },
  }), {
    name: 'patient-storage',
  }))
);
