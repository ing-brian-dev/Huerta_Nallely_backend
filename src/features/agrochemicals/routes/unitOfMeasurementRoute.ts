import { Router } from "express";
import { UnitOfMeasurementController } from "../controllers";
import { validateUnitOfMeasurement } from "../middlewares";
import { validateRequest } from "@/middlewares";
import { param } from "express-validator";

export const unitOfMeasurementRoute = Router();

const validId = param('id')
    .isInt({ min: 1 })
    .withMessage("El id debe ser un número entero positivo.");

unitOfMeasurementRoute.post('/',
    validateUnitOfMeasurement,
    validateRequest,
    UnitOfMeasurementController.createUnitOfMeasurement
);

unitOfMeasurementRoute.get('/',
    UnitOfMeasurementController.getAllUnitsOfMeasurement
);

unitOfMeasurementRoute.get('/:id',
    validId,
    validateRequest,
    UnitOfMeasurementController.getUnitOfMeasurementById
);

unitOfMeasurementRoute.put('/:id',
    validId,
    validateUnitOfMeasurement,
    validateRequest,
    UnitOfMeasurementController.updateUnitOfMeasurementById
);