import type { Request, Response } from "express";
import { agrochemicalCategoryService } from "../services";
import { sendCreated, sendSuccess, sendUpdated } from "@/utils";

export class AgrochemicalCategoryController {
    static getAllAgrochemicalCategories = async (req: Request, res: Response) => {
        const categories = await agrochemicalCategoryService.getAllCategories();
        sendSuccess(res, categories, "Categorias de agroquimicos obtenidas correctamente!");
    }

    static createAgrochemicalategory = async (req: Request, res: Response) => {
        await agrochemicalCategoryService.createCategory(req.body);
        sendCreated(res, {}, "Categoria de agroquimico creada correctamente!");
    }

    static findAgrochemicalCategoryById = async (req: Request<{ id: string }>, res: Response) => {
        const { id } = req.params;
        const category = await agrochemicalCategoryService.getCategoriById(Number(id));
        sendSuccess(res, category, "Categoria de agriquimico encontrada correctamente!");
    }

    static updateAgrochemicalCategoryById = async (req: Request<{ id: string }>, res: Response) => {
        const { id } = req.params;
        await agrochemicalCategoryService.updateCategoryById(Number(id), req.body);
        sendUpdated(res, {}, "Categoria de Agroquimico actualizada correctamente!");
    }
}