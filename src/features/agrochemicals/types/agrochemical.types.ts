import { InferAttributes, InferCreationAttributes } from "sequelize";
import { Agrochemical } from "@/db/schemas/Agrochemical";

export type InsertAgrochemical = InferCreationAttributes<Agrochemical>
export type SelectAgrochemical = InferAttributes<Agrochemical>;




