import { Router } from "express";
import { param } from "express-validator";
import { validateRequest } from "@/middlewares";
import { validateCategoryInput } from "../middlewares";
import { AgrochemicalCategoryController } from "../controllers/CategoryComtroller";;

export const categoryRoute = Router();

const validateId = param("id")
    .isInt({ min: 1 })
    .withMessage("El id debe ser un número entero positivo.");

categoryRoute.post('/',
    validateCategoryInput,
    validateRequest,
    AgrochemicalCategoryController.createAgrochemicalategory
);

categoryRoute.get('/',
    AgrochemicalCategoryController.getAllAgrochemicalCategories
);

categoryRoute.get('/:id',
    validateId,
    validateRequest,
    AgrochemicalCategoryController.findAgrochemicalCategoryById
);

categoryRoute.put('/:id',
    validateId,
    validateCategoryInput,
    validateRequest,
    AgrochemicalCategoryController.updateAgrochemicalCategoryById
);