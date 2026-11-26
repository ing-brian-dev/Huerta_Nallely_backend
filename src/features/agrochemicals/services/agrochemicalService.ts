import { ApiError } from "@/utils";
import { agrochemicalRepository, IAgrochemicalRepository } from "./index";
import { InsertAgrochemical, InsertAgrochemicalCategory } from "../types";

export class AgrochemicalService {

    constructor(
        private agrochemicalRepository: IAgrochemicalRepository
    ) { }

    async getAllAgrochemicals() {
        const agrochemicals = await this.agrochemicalRepository.findAll();
        if (agrochemicals.length === 0) throw ApiError.notFound("No hay agroquimicos creados aún.");
        return agrochemicals;
    }

    async createAgrochemical(data: InsertAgrochemical) {
        await this.findCategoryById(data.category_id);
        return await this.agrochemicalRepository.create(data);
    }

    async findAgrochemicalById(id: number) {
        const agrochemical = await this.agrochemicalRepository.findById(id);
        if (!agrochemical) throw ApiError.notFound("Agroquimico no encontrado.");
        return agrochemical;
    }

    //Categories

    async getAllCategories() {
        return await this.agrochemicalRepository.findAllCategories();
    }

    async createCategory(data: InsertAgrochemicalCategory) {
        return await this.agrochemicalRepository.createCategory(data);
    }

    async findCategoryById(id: number) {
        const category = await this.agrochemicalRepository.findCategoryById(id);
        if (!category) throw ApiError.notFound("Categoria de Agroquimico no obtenida.");
        return category;
    }
}

export const agrochemicalService = new AgrochemicalService(agrochemicalRepository);