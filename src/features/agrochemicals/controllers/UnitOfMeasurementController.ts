import type { Request, Response } from "express";
import { unitOfMeasurementService } from "../services";
import { sendCreated, sendSuccess, sendUpdated } from "@/utils";

export class UnitOfMeasurementController {

    static createUnitOfMeasurement = async (req: Request, res: Response) => {
        await unitOfMeasurementService.createUnitOfMeasurement(req.body);
        sendCreated(res, {}, "Unidad de Medida creada correctamente!");
    }

    static getAllUnitsOfMeasurement = async (req: Request, res: Response) => {
        const unitsOfMeasurement = await unitOfMeasurementService.getAllUnitsOfMeasurement();
        sendSuccess(res, unitsOfMeasurement, "Unidades de Medida obtenidas correctamente!");
    }

    static getUnitOfMeasurementById = async (req: Request<{ id: string }>, res: Response) => {
        const { id } = req.params;
        const unitOfMeasurement = await unitOfMeasurementService.getUnitOfMeasurementById(Number(id));
        sendSuccess(res, unitOfMeasurement, "Unidad de Medida obtenida correctamente!");
    }

    static updateUnitOfMeasurementById = async (req: Request<{ id: string }>, res: Response) => {
        const { id } = req.params;
        await unitOfMeasurementService.updateUnitOfMeasurement(Number(id), req.body);
        sendUpdated(res,{}, "Unidad de Medida Actualizada correctamente!");
    }
}