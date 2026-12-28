import { Router } from "express";
import { downloadPdfConversion, getConversion, getConversionById } from "../controller/conversion-history.controller.js";
import { deleteConversionById } from "../controller/conversion-history.controller.js";
import { deleteAll } from "../controller/conversion-history.controller.js";


const router = Router();
router.get('/', getConversion)
router.get('/:id', getConversionById)
router.delete('/:id',deleteConversionById)
router.get('/:id', downloadPdfConversion)
router.delete('/',deleteAll)
export default router;

