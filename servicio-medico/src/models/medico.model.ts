import { DataTypes } from "sequelize";
import { sequelize } from "../config/database";

export const Medico = sequelize.define(
    "Medico",
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        nombre: {
            type: DataTypes.STRING,
            allowNull: false
        },
        especialidad: {
            type: DataTypes.STRING,
            allowNull: false
        }
    },
    {
        tableName: "medico",
        timestamps: false
    }
);