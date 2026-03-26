
export type rol =  "backend" | "frontend" | "QA" | "analista";
export type seniority = "junior" | "sem" | "senior";
export type estado = "abierto" | "aprobado" | "rechazado" | "mergueado";
export type prioridad = "Alta" | "Media" | "Baja";
export type tipo = "bug" | "mejora";


export interface desarrollador {
    nombre:string;
    rol: rol;
    seniority: seniority;
    tecnologías:string;
    disponibilidad: boolean;
};

export interface repositorio {
    nombre: string;
    url:string;
    rama:string;
    lenguaje:string;
};  

export interface pullRequest {
    id: number;
    título:string;
    estado:estado;
    autor: desarrollador;
    reviewers: desarrollador;
    lineasDeCodigo:number;
};

export interface issue {
    id: number;
    título: string;
    tipo: tipo;
    prioridad: prioridad;
    estado: estado;
    asignadoA: desarrollador;
};

export interface proyecto {
    nombre: string;
    repositorio: repositorio;
    issues: issue;
    pullRequests: pullRequest;
    desarrolladores: desarrollador;
};