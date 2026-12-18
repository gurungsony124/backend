// tell which  url goes to which  function
import { Router } from "express"
import { convertMarkdown } from "../controller/convert.controller.js"
import { uploadFile } from "../middleware/upload.js"

const router = Router()
router.post('/', uploadFile.single('file'), convertMarkdown)

export default router;
// When a file uses export default, whoever imports it can give it any name
