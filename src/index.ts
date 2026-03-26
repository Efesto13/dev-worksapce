import type {desarrollador, repositorio, pullRequest , issue, proyecto} from "./types"




const dev1: desarrollador = {
    nombre: "Salome",
    rol: "QA",
    seniority: "sem",
    tecnologías: "C#",
    disponibilidad: true,
};

const dev2: desarrollador = {
    nombre: "Marika",
    rol: "backend",
    seniority: "junior",
    tecnologías: "Next.js",
    disponibilidad: false,
};

const dev3: desarrollador = {
    nombre: "Carlos",
    rol: "frontend",
    seniority: "sem",
    tecnologías: "Angular",
    disponibilidad: true,
};

const dev4: desarrollador = {
    nombre: "Santiago",
    rol: "analista",
    seniority: "senior",
    tecnologías: "MYSQL",
    disponibilidad: false,
};

const desarrollo =[dev1,dev2,dev3,dev4];

const repos: repositorio[] = [
    {nombre: "Ardidas",
    url:"https://ardidas.com",
    rama:"main",
    lenguaje:"C#,"}
];

const pull: pullRequest[] =[
    {
        id: 1,
        título:"cambiar cositos",
        estado:"abierto",
        autor: dev4,
        reviewers: dev4,
        lineasDeCodigo:50,
    },
    {
        id: 2,
        título:"botones funcionales",
        estado:"aprobado",
        autor: dev3,
        reviewers: dev3,
        lineasDeCodigo:100,
    },
    {
        id: 3,
        título:"cambiar landing page",
        estado:"rechazado",
        autor: dev3,
        reviewers: dev3,
        lineasDeCodigo:0,
    },
    {
        id: 1,
        título:"modularizar",
        estado:"mergueado",
        autor: dev1,
        reviewers: dev1,
        lineasDeCodigo:400,
    }
];

const issues: issue[] =[
    {
        id: 1,
        título: "Los botones no funcionan",
        tipo: "bug",
        prioridad: "Alta",
        estado: "abierto",
        asignadoA: dev1,  
    },
    {
        id: 2,
        título: "Cambios en los features",
        tipo: "mejora",
        prioridad: "Baja",
        estado: "aprobado",
        asignadoA: dev3,  
    },
    {
        id: 3,
        título: "Combinar codigos",
        tipo: "mejora",
        prioridad: "Baja",
        estado: "aprobado",
        asignadoA: dev4,  
    },
    {
        id: 4,
        título: "solucion de errores",
        tipo: "mejora",
        prioridad: "Alta",
        estado: "rechazado",
        asignadoA: dev1,  
    },
    {
        id: 5,
        título: "Quitar lineas mal comentadas",
        tipo: "bug",
        prioridad: "Baja",
        estado: "mergueado",
        asignadoA: dev2,  
    },

];

const proyectos : proyecto=[] =[
   { 
    nombre: "Ardidas",
    repositorio: repos ,
    issue: issues,
    pullRequests: pull,
    desarrolladores: desarrollo,
}
];