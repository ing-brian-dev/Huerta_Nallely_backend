import { Agrochemical, AgrochemicalCategory, UnitOfMeasurement } from "@/db/schemas";
import { InsertAgrochemical, InsertAgrochemicalCategory, SelectAgrochemical, SelectAgrochemicalCategory } from "../types";

export interface IAgrochemicalRepository {
    findAll(): Promise<SelectAgrochemical[]>;
    create(data: InsertAgrochemical): Promise<void>;
    findById(id: number): Promise<SelectAgrochemical>;
    updateById(id: number, agrochemical: InsertAgrochemical): Promise<void>;
}

export class AgrochemicalRepository implements IAgrochemicalRepository {

    async findAll() {
        return await Agrochemical.findAll({
            include: [
                {
                    model: AgrochemicalCategory,
                    attributes: ["id", "name"],
                },
                {
                    model: UnitOfMeasurement,
                    attributes: ["id", "name"],
                },
            ],
            order: [["createdAt", "DESC"]],
        });
    }

    async create(data: InsertAgrochemical) {
        await Agrochemical.create(data);
    }

    async findById(id: number) {
        return await Agrochemical.findByPk(id);
    }

    async updateById(id: number, agrochemical: InsertAgrochemical) {
        await Agrochemical.update(agrochemical, {
            where: { id }
        });
        return;
    }

}

export const agrochemicalRepository = new AgrochemicalRepository();