import type { Request, Response, NextFunction } from "express";
import { body } from "express-validator";

export const validateUnitOfMeasurement = async (req: Request, res: Response, next: NextFunction) => {

    await body("name")
        .trim()
        .notEmpty()
        .withMessage("El nombre de la unidad es requerido.")
        .bail()
        .isLength({ min: 1, max: 50 })
        .withMessage("El nombre debe tener entre 1 y 50 caracteres.")
        .run(req);

    await body("description")
        .trim()
        .notEmpty()
        .withMessage("La descripcion de la unidad es requerida.")
        .bail()
        .isLength({ min: 2, max: 255 })
        .withMessage("La descripcion debe tener entre 2 y 255 caracteres.")
        .run(req);

    next();
}