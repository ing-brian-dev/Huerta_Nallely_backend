import { ApiError } from "@/utils";
import { InsertAgrochemicalCategory } from "../types";
import { agrochemicalCategoryRepository, IAgrochemicalCategoryRepository } from "./categoryRepository";

export class AgrochemicalCategoryService {

    constructor(
        private agrochemicalCategoryRepository: IAgrochemicalCategoryRepository
    ) { }

    async createCategory(data: InsertAgrochemicalCategory) {
        await this.agrochemicalCategoryRepository.create(data);
    }

    async getAllCategories() {
        return await this.agrochemicalCategoryRepository.getAll();
    }

    async getCategoriById(id: number) {
        const category = await this.agrochemicalCategoryRepository.findById(id);
        if (!category) throw ApiError.notFound("Categoria no encontrada.");
        return category;
    }

    async updateCategoryById(id: number, category: InsertAgrochemicalCategory) {
        await this.getCategoriById(id);
        await this.agrochemicalCategoryRepository.updateById(id, category);
    }
}

export const agrochemicalCategoryService = new AgrochemicalCategoryService(agrochemicalCategoryRepository);