let colegio = {
    nombre: "Normal SUperior de Popayan",
    direccion: "Calle 17No 11A-43",
    estudiantes: [
        {
            nombre: "Emilio",
            grado: "10A",
            materias: [
                { nombre: "Arte", profesor: "Alexa", nota: 4 },
                { nombre: "Edu.Fisica", profesor: "Andres", nota: 2 },
                { nombre: "Informatica", profesor: "Santiago", nota: 5 }
            ]
        },
        {
            nombre: "Pepito",
            grado: "10A",
            materias: [
                { nombre: "Arte", profesor: "Alexa", nota: 2 },
                { nombre: "Edu.Fisica", profesor: "Andres", nota: 5 },
                { nombre: "Informatica", profesor: "Santiago", nota: 4}
            ]
        }
    ]
}

colegio.estudiantes.forEach(estudiante => {
    let suma = 0;
    estudiante.materias.forEach(materia => {
        suma += materia.nota;
    });
    let promedio = suma / estudiante.materias.length;
    console.log("Promedio de", estudiante.nombre, ":", promedio);
});