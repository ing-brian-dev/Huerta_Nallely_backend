import { Router } from "express";
import { param } from "express-validator";
import { validateRequest } from "@/middlewares";
import { validateAgrochemicalCategoryInput } from "../middlewares";
import { AgrochemicalController } from "../controllers";

export const agrochemicalCategoryRoute = Router();

const validateId = param("id")
    .isInt({ min: 1 })
    .withMessage("El id debe ser un número entero positivo.");

//Categories
agrochemicalCategoryRoute.post('/',
    validateAgrochemicalCategoryInput,
    validateRequest,
    AgrochemicalController.createAgrochemicalCategory
);

agrochemicalCategoryRoute.get('/',
    AgrochemicalController.getAllAgrochemicalCategories
);

agrochemicalCategoryRoute.get('/:id',
    validateId,
    validateRequest,
    AgrochemicalController.findAgrochemicalCategory
);