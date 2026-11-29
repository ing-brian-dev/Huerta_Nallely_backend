import type { Request, Response } from "express";
import { agrochemicalService } from "../services/agrochemicalService";
import { sendCreated, sendSuccess, sendUpdated } from "@/utils";

export class AgrochemicalController {

    static getAllAgrochemicals = async (req: Request, res: Response) => {
        const agrochemicals = await agrochemicalService.getAllAgrochemicals();
        return sendSuccess(res, agrochemicals, 'Agroquimicos obtenidos con exito.')
    }

    static createAgrochemical = async (req: Request, res: Response) => {
        await agrochemicalService.createAgrochemical(req.body);
        return sendCreated(res, {}, 'Agroquimico creado con exito.');
    }

    static findAgrochemicalById = async (req: Request<{ id: string }>, res: Response) => {
        const { id } = req.params;
        const agrochemical = await agrochemicalService.findAgrochemicalById(Number(id));
        return sendSuccess(res, agrochemical, 'Agroquimico obtenido con exito.');
    }

    static updateAgrochemicalById = async (req: Request<{ id: string }>, res: Response) => {
        const { id } = req.params;
        await agrochemicalService.updateAgrochemicalById(Number(id), req.body);
        sendUpdated(res, {}, "Agroquimico Actualizado con exito.");
    }
}