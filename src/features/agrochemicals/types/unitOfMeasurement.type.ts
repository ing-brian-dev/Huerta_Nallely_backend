import { InferAttributes, InferCreationAttributes } from "sequelize";
import { UnitOfMeasurement } from "@/db/schemas";


export type InserUnitOfMeasurement = InferCreationAttributes<UnitOfMeasurement>;
export type SelectUnitOfMeasurement = InferAttributes<UnitOfMeasurement>;