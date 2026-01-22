import { createContext, useContext, useState, ReactNode } from "react";

export type Equipment = {
  id: string;
  name: string;
  price: string;
  status: string;
  category: string; 
  image: string;  
};

type EquipmentContextType = {
  equipments: Equipment[];
  addEquipment: (equipment: Equipment) => void;
  deleteEquipment: (id: string) => void;
  updateEquipment: (equipment: Equipment) => void;
};

const EquipmentContext = createContext<EquipmentContextType | null>(null);

export function EquipmentProvider({ children }: { children: ReactNode }) {
  const [equipments, setEquipments] = useState<Equipment[]>([]);

  // ADD
  const addEquipment = (equipment: Equipment) => {
    setEquipments((prev) => [...prev, equipment]);
  };

  // DELETE
  const deleteEquipment = (id: string) => {
    setEquipments((prev) => prev.filter((e) => e.id !== id));
  };

  // EDIT / UPDATE
  const updateEquipment = (updated: Equipment) => {
    setEquipments((prev) =>
      prev.map((e) => (e.id === updated.id ? updated : e))
    );
  };

  return (
    <EquipmentContext.Provider
      value={{ equipments, addEquipment, deleteEquipment, updateEquipment }}
    >
      {children}
    </EquipmentContext.Provider>
  );
}

export function useEquipments() {
  const context = useContext(EquipmentContext);
  if (!context) {
    throw new Error("useEquipments must be used inside EquipmentProvider");
  }
  return context;
}