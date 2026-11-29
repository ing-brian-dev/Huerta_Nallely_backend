import { AgrochemicalCategory } from "@/db/schemas";
import { InsertAgrochemicalCategory, SelectAgrochemicalCategory } from "../types";

export interface IAgrochemicalCategoryRepository {
    create(data: InsertAgrochemicalCategory): Promise<void>;
    getAll(): Promise<SelectAgrochemicalCategory[]>;
    findById(id: number): Promise<SelectAgrochemicalCategory>;
    updateById(id: number, category: InsertAgrochemicalCategory): Promise<void>;
}

export class AgrochemicalCategoryRepository implements IAgrochemicalCategoryRepository {
    async create(data: InsertAgrochemicalCategory) {
        await AgrochemicalCategory.create(data);
        return;
    }

    async getAll(): Promise<SelectAgrochemicalCategory[]> {
        return await AgrochemicalCategory.findAll();
    }

    async findById(id: number) {
        return await AgrochemicalCategory.findByPk(id);
    }

    async updateById(id: number, category: InsertAgrochemicalCategory) {
        await AgrochemicalCategory.update(category, {
            where: { id }
        });
        return;
    }

}

export const agrochemicalCategoryRepository = new AgrochemicalCategoryRepository();