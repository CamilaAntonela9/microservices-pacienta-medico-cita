import Fastify from "fastify";
import dotenv from "dotenv";
import { sequelize } from "./src/config/database";
import { citaRouter } from "./src/router/cita.router";

dotenv.config();
const app = Fastify({ logger: true });
app.register(citaRouter, { prefix: "/api" });

const iniciar = async () => {
    try {
        await sequelize.authenticate();
        await sequelize.sync();
        const puerto = Number(process.env.PORT) || 3003;
        await app.listen({ port: puerto, host: "0.0.0.0" });
    } catch (error) {
        app.log.error(error);
    }
};
iniciar();