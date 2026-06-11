const API_URL = "";

const formPaciente = document.getElementById("formPaciente");
const formMedico = document.getElementById("formMedico");
const formCita = document.getElementById("formCita");

const mensaje = document.getElementById("mensaje");

document.addEventListener("DOMContentLoaded", cargarDatos);

formPaciente.addEventListener("submit", async function (event) {
    event.preventDefault();

    const paciente = {
        nombre: document.getElementById("pacienteNombre").value,
        documento: document.getElementById("pacienteDocumento").value,
        telefono: document.getElementById("pacienteTelefono").value,
        correo: document.getElementById("pacienteCorreo").value
    };

    try {
        await enviarDatos("/pacientes", paciente);
        mostrarMensaje("Paciente registrado correctamente.", "exito");
        formPaciente.reset();
        cargarDatos();
    } catch (error) {
        mostrarMensaje(error.message, "error");
    }
});

formMedico.addEventListener("submit", async function (event) {
    event.preventDefault();

    const medico = {
        nombre: document.getElementById("medicoNombre").value,
        especialidad: document.getElementById("medicoEspecialidad").value,
        consultorio: document.getElementById("medicoConsultorio").value
    };

    try {
        await enviarDatos("/medicos", medico);
        mostrarMensaje("Médico registrado correctamente.", "exito");
        formMedico.reset();
        cargarDatos();
    } catch (error) {
        mostrarMensaje(error.message, "error");
    }
});

formCita.addEventListener("submit", async function (event) {
    event.preventDefault();

    const cita = {
        fecha: document.getElementById("citaFecha").value,
        hora: document.getElementById("citaHora").value,
        pacienteId: Number(document.getElementById("citaPaciente").value),
        medicoId: Number(document.getElementById("citaMedico").value)
    };

    try {
        await enviarDatos("/citas", cita);
        mostrarMensaje("Cita médica agendada correctamente.", "exito");
        formCita.reset();
        cargarDatos();
    } catch (error) {
        mostrarMensaje(error.message, "error");
    }
});

async function enviarDatos(endpoint, datos) {
    const respuesta = await fetch(API_URL + endpoint, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
    });

    const contenido = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(obtenerMensajeError(contenido));
    }

    return contenido;
}

async function cargarDatos() {
    try {
        const pacientes = await obtenerDatos("/pacientes");
        const medicos = await obtenerDatos("/medicos");
        const citas = await obtenerDatos("/citas");

        pintarPacientes(pacientes);
        pintarMedicos(medicos);
        pintarCitas(citas);

        llenarSelectPacientes(pacientes);
        llenarSelectMedicos(medicos);

        document.getElementById("totalPacientes").textContent = pacientes.length;
        document.getElementById("totalMedicos").textContent = medicos.length;
        document.getElementById("totalCitas").textContent = citas.length;

    } catch (error) {
        mostrarMensaje("No fue posible cargar la información de la API.", "error");
    }
}

async function obtenerDatos(endpoint) {
    const respuesta = await fetch(API_URL + endpoint);

    if (!respuesta.ok) {
        throw new Error("Error al consultar " + endpoint);
    }

    return await respuesta.json();
}

function pintarPacientes(pacientes) {
    const tabla = document.getElementById("tablaPacientes");
    tabla.innerHTML = "";

    if (pacientes.length === 0) {
        tabla.innerHTML = `<tr><td colspan="5">No hay pacientes registrados.</td></tr>`;
        return;
    }

    pacientes.forEach(paciente => {
        tabla.innerHTML += `
            <tr>
                <td>${paciente.id}</td>
                <td>${paciente.nombre}</td>
                <td>${paciente.documento}</td>
                <td>${paciente.telefono}</td>
                <td>${paciente.correo || "Sin correo"}</td>
            </tr>
        `;
    });
}

function pintarMedicos(medicos) {
    const tabla = document.getElementById("tablaMedicos");
    tabla.innerHTML = "";

    if (medicos.length === 0) {
        tabla.innerHTML = `<tr><td colspan="4">No hay médicos registrados.</td></tr>`;
        return;
    }

    medicos.forEach(medico => {
        tabla.innerHTML += `
            <tr>
                <td>${medico.id}</td>
                <td>${medico.nombre}</td>
                <td>${medico.especialidad}</td>
                <td>${medico.consultorio}</td>
            </tr>
        `;
    });
}

function pintarCitas(citas) {
    const tabla = document.getElementById("tablaCitas");
    tabla.innerHTML = "";

    if (citas.length === 0) {
        tabla.innerHTML = `<tr><td colspan="7">No hay citas registradas.</td></tr>`;
        return;
    }

    citas.forEach(cita => {
        const estadoClase = cita.estado === "CANCELADA" ? "cancelada" : "programada";
        const botonCancelar = cita.estado === "CANCELADA"
            ? `<button class="btn-deshabilitado" disabled>Cancelada</button>`
            : `<button class="btn-cancelar" onclick="cancelarCita(${cita.id})">Cancelar</button>`;

        tabla.innerHTML += `
            <tr>
                <td>${cita.id}</td>
                <td>${cita.fecha}</td>
                <td>${cita.hora}</td>
                <td>${cita.paciente ? cita.paciente.nombre : "Sin paciente"}</td>
                <td>${cita.medico ? cita.medico.nombre : "Sin médico"}</td>
                <td><span class="estado ${estadoClase}">${cita.estado}</span></td>
                <td>${botonCancelar}</td>
            </tr>
        `;
    });
}

function llenarSelectPacientes(pacientes) {
    const select = document.getElementById("citaPaciente");
    select.innerHTML = `<option value="">Seleccione un paciente</option>`;

    pacientes.forEach(paciente => {
        select.innerHTML += `
            <option value="${paciente.id}">
                ${paciente.nombre} - ${paciente.documento}
            </option>
        `;
    });
}

function llenarSelectMedicos(medicos) {
    const select = document.getElementById("citaMedico");
    select.innerHTML = `<option value="">Seleccione un médico</option>`;

    medicos.forEach(medico => {
        select.innerHTML += `
            <option value="${medico.id}">
                ${medico.nombre} - ${medico.especialidad}
            </option>
        `;
    });
}

async function cancelarCita(id) {
    const confirmar = confirm("¿Está seguro de cancelar esta cita?");

    if (!confirmar) {
        return;
    }

    try {
        const respuesta = await fetch(API_URL + `/citas/${id}`, {
            method: "DELETE"
        });

        const contenido = await respuesta.json();

        if (!respuesta.ok) {
            throw new Error(obtenerMensajeError(contenido));
        }

        mostrarMensaje("Cita cancelada correctamente.", "exito");
        cargarDatos();

    } catch (error) {
        mostrarMensaje(error.message, "error");
    }
}

function mostrarMensaje(texto, tipo) {
    mensaje.textContent = texto;
    mensaje.className = `mensaje ${tipo}`;

    setTimeout(() => {
        mensaje.className = "mensaje oculto";
    }, 5000);
}

function obtenerMensajeError(error) {
    if (error.mensaje) {
        return error.mensaje;
    }

    if (error.campos) {
        return Object.values(error.campos).join(" ");
    }

    if (error.message) {
        return error.message;
    }

    return "Ocurrió un error inesperado.";
}