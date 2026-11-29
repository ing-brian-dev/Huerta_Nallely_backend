import { InferAttributes, InferCreationAttributes } from "sequelize";
import { AgrochemicalCategory } from "@/db/schemas";

export type InsertAgrochemicalCategory = InferCreationAttributes<AgrochemicalCategory>;
export type SelectAgrochemicalCategory = InferAttributes<AgrochemicalCategory>;