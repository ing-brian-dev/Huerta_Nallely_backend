import { ApiError } from "@/utils";
import { agrochemicalCategoryRepository, agrochemicalRepository, IAgrochemicalCategoryRepository, IAgrochemicalRepository, IUnitOfMeasurementRepository, unitOfMeasurementRepository } from "./index";
import { InsertAgrochemical } from "../types";

export class AgrochemicalService {

    constructor(
        private agrochemicalRepository: IAgrochemicalRepository,
        private agrochemicalCategoryRepository: IAgrochemicalCategoryRepository,
        private unitOfMeasurementRepository: IUnitOfMeasurementRepository
    ) { }

    async getAllAgrochemicals() {
        return await this.agrochemicalRepository.findAll();
    }

    async createAgrochemical(data: InsertAgrochemical) {
        Promise.all([
            await this.findCategoryById(data.category_id),
            await this.findUnitOfMeasurement(data.unit_of_measurement_id)
        ]);

        return await this.agrochemicalRepository.create(data);
    }

    async findAgrochemicalById(id: number) {
        const agrochemical = await this.agrochemicalRepository.findById(id);
        if (!agrochemical) throw ApiError.notFound("Agroquimico no encontrado.");
        return agrochemical;
    }

    async findCategoryById(id: number) {
        const category = await this.agrochemicalCategoryRepository.findById(id);
        if (!category) throw ApiError.notFound("Categoria no encontrada.");
        return category;
    }

    async findUnitOfMeasurement(id: number) {
        const unitOfMeasurement = await this.unitOfMeasurementRepository.findById(id);
        if (!unitOfMeasurement) throw ApiError.notFound("Unidad de medida no encontrada.");
        return unitOfMeasurement;
    }

    async updateAgrochemicalById(id: number, agrochemical: InsertAgrochemical) {
        Promise.all([
            await this.findAgrochemicalById(id),
            await this.findCategoryById(agrochemical.category_id),
            await this.findUnitOfMeasurement(agrochemical.unit_of_measurement_id)
        ]);
        await this.agrochemicalRepository.updateById(id, agrochemical);
    }
}

export const agrochemicalService = new AgrochemicalService(agrochemicalRepository, agrochemicalCategoryRepository, unitOfMeasurementRepository);