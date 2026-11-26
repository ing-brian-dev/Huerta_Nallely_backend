import { UnitOfMeasurement } from "@/db/schemas";
import { InserUnitOfMeasurement, SelectUnitOfMeasurement } from "../types";

export interface IUnitOfMeasurementRepository {
    create(data: InserUnitOfMeasurement): Promise<void>;
    findAll(): Promise<SelectUnitOfMeasurement[]>;
    findById(id: number): Promise<SelectUnitOfMeasurement>;
}

export class UnitOfMeasurementRepository implements IUnitOfMeasurementRepository {
    async create(data: InserUnitOfMeasurement) {
        await UnitOfMeasurement.create(data);
    }

    async findAll() {
        return await UnitOfMeasurement.findAll();
    }

    async findById(id: number) {
        return await UnitOfMeasurement.findByPk(id);
    }
}

export const unitOfMeasurementRepository = new UnitOfMeasurementRepository();