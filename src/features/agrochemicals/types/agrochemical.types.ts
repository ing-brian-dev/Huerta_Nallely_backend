import { InferAttributes, InferCreationAttributes } from "sequelize";
import { AgrochemicalCategory } from "@/db/schemas";
import { Agrochemical } from "@/db/schemas/Agrochemical";

export type InsertAgrochemical = InferCreationAttributes<Agrochemical>
export type SelectAgrochemical = InferAttributes<Agrochemical>;

export type InsertAgrochemicalCategory = InferCreationAttributes<AgrochemicalCategory>;
export type SelectAgrochemicalCategory = InferAttributes<AgrochemicalCategory>;



