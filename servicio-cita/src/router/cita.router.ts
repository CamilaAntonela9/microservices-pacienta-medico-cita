import type { FastifyInstance } from "fastify";
import { obtenerCitas, crearCita } from "../controllers/cita.controller";

export const citaRouter = async (app: FastifyInstance) => {
    
    app.get("/citas", async (req, reply) => {
        try {
            const citas = await obtenerCitas();
            return citas;
        } catch (error: any) {
            return reply.code(500).send({ error: "Error al obtener las citas" });
        }
    });

    app.post("/citas", async (req, reply) => {
        try {
            const nuevaCita = await crearCita(req.body);
            return reply.code(201).send(nuevaCita);
        } catch (error: any) {
            return reply.code(400).send({ error: error.message });
        }
    });
};