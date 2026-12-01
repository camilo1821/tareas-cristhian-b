export const API_URL =
    location.hostname === "localhost" || location.hostname === "127.0.0.1"
        ? "http://localhost:8080/api/tasks"
        : "https://URL-DE-TU-BACKEND/api/tasks"; // reemplazar cuando el backend esté publicado

function aBackend(tarea) {
    return {
        name: tarea.nombre,
        description: tarea.descripcion,
        assignedTo: tarea.asignado,
        dueDate: tarea.fechaEntrega,
        status: tarea.estado
    };
}

function aFrontend(tarea) {
    return {
        id: tarea.id,
        nombre: tarea.name,
        descripcion: tarea.description,
        asignado: tarea.assignedTo,
        fechaEntrega: tarea.dueDate,
        estado: tarea.status
    };
}

export async function obtenerTareas() {
    const respuesta = await fetch(API_URL);
    if (!respuesta.ok) throw new Error("Error al obtener las tareas: " + respuesta.status);
    const tareas = await respuesta.json();
    return tareas.map(aFrontend);
}

export async function crearTarea(tarea) {
    const respuesta = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(aBackend(tarea))
    });
    if (!respuesta.ok) throw new Error("Error al crear la tarea: " + respuesta.status);
    return aFrontend(await respuesta.json());
}

export async function actualizarTarea(id, tarea) {
    const respuesta = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(aBackend(tarea))
    });
    if (!respuesta.ok) throw new Error("Error al actualizar la tarea: " + respuesta.status);
    return aFrontend(await respuesta.json());
}

export async function eliminarTarea(id) {
    const respuesta = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!respuesta.ok) throw new Error("Error al eliminar la tarea: " + respuesta.status);
}