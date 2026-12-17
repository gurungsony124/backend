// tell which  url goes to which  function
import { Router } from "express"
import { convertMarkdown } from "../controller/convert.controller.js"
const router = Router()
router.post('/',convertMarkdown )

export default router;
