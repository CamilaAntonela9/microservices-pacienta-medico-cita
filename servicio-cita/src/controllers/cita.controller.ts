import { Cita } from "../models/cita.model";

const PACIENTES_URL = process.env.PACIENTES_SERVICE_URL || 'http://localhost:3001/api/pacientes/';
const MEDICOS_URL = process.env.MEDICOS_SERVICE_URL || 'http://localhost:3002/api/medicos/';

export const obtenerCitas = async () => {
    return await Cita.findAll();
};

export const crearCita = async (data: any) => {
    // 1. Validar Paciente de forma distribuida
    const resPaciente = await fetch(`${PACIENTES_URL}${data.pacienteId}`);
    if (!resPaciente.ok) {
        throw new Error("Paciente no Existe");
    }

    // 2. Validar Médico de forma distribuida
    const resMedico = await fetch(`${MEDICOS_URL}${data.medicoId}`);
    if (!resMedico.ok) {
        throw new Error("Medico no Existe");
    }

    // 3. Si ambos existen, se guarda la cita
    return await Cita.create(data);
};