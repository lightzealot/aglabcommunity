/** Las situaciones que se trabajan, como en andresgomez.store. */
export const NEEDS = [
  { id: "datos", label: "Copiar los mismos datos en hojas de cálculo, correo y CRM" },
  { id: "reportes", label: "Preparar propuestas y reportes repetitivos" },
  { id: "seguimiento", label: "Dar seguimiento a los clientes" },
  { id: "documentos", label: "Buscar, clasificar y revisar documentos" },
  { id: "otra", label: "Otra cosa" },
] as const;

export const needLabel = (id: string) => NEEDS.find((n) => n.id === id)?.label ?? "Otra cosa";
