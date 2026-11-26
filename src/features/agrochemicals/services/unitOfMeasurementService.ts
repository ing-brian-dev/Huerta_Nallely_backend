import { ApiError } from "@/utils";
import { InserUnitOfMeasurement } from "../types";
import { IUnitOfMeasurementRepository, unitOfMeasurementRepository } from "./index";


export class UnitOfMeasurementService {

    constructor(
        private unitOfMeasurementRepository: IUnitOfMeasurementRepository
    ) { }

    async createUnitOfMeasurement(data: InserUnitOfMeasurement) {
        await this.unitOfMeasurementRepository.create(data);
    }

    async getAllUnitsOfMeasurement() {
        const unitsOfMeasurement = await this.unitOfMeasurementRepository.findAll();
        if (unitsOfMeasurement.length === 0) throw ApiError.notFound("No se encontraron unidades de medida.");
        return unitsOfMeasurement;
    }

    async getUnitOfMeasurementById(id: number) {
        const unitOfMeasurement = await this.unitOfMeasurementRepository.findById(id);
        if (!unitOfMeasurement) throw ApiError.notFound("Unidad de medida no encontrada");
        return unitOfMeasurement;
    }
}

export const unitOfMeasurementService = new UnitOfMeasurementService(unitOfMeasurementRepository);