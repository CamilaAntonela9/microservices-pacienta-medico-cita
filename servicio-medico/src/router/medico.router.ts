import type { FastifyInstance } from "fastify";
import {
    obtenerMedicos,
    obtenerMedicoId,
    crearMedico,
    actualizarMedico,
    eliminarMedico
} from "../controllers/medico.controller";

export const medicoRouter = async (app: FastifyInstance) => {
    app.get("/medicos", obtenerMedicos);

    app.get("/medicos/:id", async (req, reply) => {
        try {
            const { id } = req.params as { id: string };
            return await obtenerMedicoId(Number(id));
        } catch (error) {
            return reply.code(404).send({ error: "No se encontró el médico con ese ID" });
        }
    });

    app.post("/medicos", async (req, reply) => {
        const nuevo = await crearMedico(req.body);
        return reply.code(201).send(nuevo);
    });

    app.put("/medicos/:id", async (req, reply) => {
        try {
            const { id } = req.params as { id: string };
            return await actualizarMedico(Number(id), req.body);
        } catch (error) {
            return reply.code(400).send({ error: "No se pudo actualizar médico" });
        }
    });

    app.delete("/medicos/:id", async (req, reply) => {
        try {
            const { id } = req.params as { id: string };
            return await eliminarMedico(Number(id));
        } catch (error) {
            return reply.code(404).send({ error: "No se pudo eliminar médico" });
        }
    });
};