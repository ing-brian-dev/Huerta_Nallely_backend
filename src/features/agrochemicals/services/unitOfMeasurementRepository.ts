import { UnitOfMeasurement } from "@/db/schemas";
import { InserUnitOfMeasurement, SelectUnitOfMeasurement } from "../types";

export interface IUnitOfMeasurementRepository {
    create(data: InserUnitOfMeasurement): Promise<void>;
    findAll(): Promise<SelectUnitOfMeasurement[]>;
    findById(id: number): Promise<SelectUnitOfMeasurement>;
    updateById(id: number, unitOfMeasurement: InserUnitOfMeasurement): Promise<void>;
}

export class UnitOfMeasurementRepository implements IUnitOfMeasurementRepository {
    async create(data: InserUnitOfMeasurement) {
        await UnitOfMeasurement.create(data);
        return;
    }

    async findAll() {
        return await UnitOfMeasurement.findAll();
    }

    async findById(id: number) {
        return await UnitOfMeasurement.findByPk(id);
    }

    async updateById(id: number, unitOfMeasurement: InserUnitOfMeasurement) {
        await UnitOfMeasurement.update(unitOfMeasurement, {
            where: { id }
        });
        return;
    }
}

export const unitOfMeasurementRepository = new UnitOfMeasurementRepository();