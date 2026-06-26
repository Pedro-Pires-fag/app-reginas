export interface Movie {
  id: string;
  titulo: string;
  genero: string;
  ano: string;
  nota: number;
  status: "Assistido" | "Quero ver";
}