import { Router } from "express";
import { param } from "express-validator";
import { validateRequest } from "@/middlewares";
import { AgrochemicalController } from "../controllers";
import { validateAgrochemicalInput } from "../middlewares";

export const agrochemicalRoute = Router();

const validateId = param("id")
    .isInt({ min: 1 })
    .withMessage("El id debe ser un número entero positivo.");

agrochemicalRoute.get('/',
    AgrochemicalController.getAllAgrochemicals
)

agrochemicalRoute.post('/',
    validateAgrochemicalInput,
    validateRequest,
    AgrochemicalController.createAgrochemical
);

agrochemicalRoute.get('/:id',
    validateId,
    validateRequest,
    AgrochemicalController.findAgrochemicalById
);

agrochemicalRoute.put('/:id',
    validateId,
    validateAgrochemicalInput,
    validateRequest,
    AgrochemicalController.updateAgrochemicalById
)