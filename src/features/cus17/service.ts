import { HttpClient } from "../../core/HttpClient.js";


type TrabajadorResp = {
    status: "success" | "error";
    data: { nombreTrabajador: string }[];
};



export class Cus17Service {

    private http: HttpClient;

    constructor() {
        this.http = new HttpClient("http://localhost/ServicioWebTaller/CUS17/");
    }

    async obtenerTrabajadorNombre(): Promise<string> {
        const resp = await this.http.get("obtenerTrabajador.php") as TrabajadorResp;
        if (resp.status === "success" && resp.data.length) {
            return resp.data[0].nombreTrabajador;
        }
        return "(sin trabajador)";
    }

    // Métodos para interactuar con la API
}
