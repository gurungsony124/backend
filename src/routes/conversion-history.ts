import { Router } from "express";
import { getConversion, getConversionById } from "../controller/conversion-history.controller.js";
import { deleteConversionById } from "../controller/conversion-history.controller.js";


const router = Router();
router.get('/', getConversion)
router.get('/:id', getConversionById)
router.delete('/:id',deleteConversionById)
export default router;

