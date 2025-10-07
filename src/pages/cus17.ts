import { Cus17Service } from "../features/cus17/service.js";

const service = new Cus17Service();

async function cargarTrabajador() {
    const input = document.getElementById("nombreTrabajador") as HTMLInputElement | null;
    if (!input) return;

    try {
        const nombre = await service.obtenerTrabajadorNombre();
        input.value = nombre;
    } catch {
        input.value = "(error cargando)";
    }

}

async function init() {
    await cargarTrabajador();
}

init();