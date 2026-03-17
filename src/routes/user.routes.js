import { Router } from "express"
import {
getUsers,
getUser,
createUser,
deleteUser,
uploadUserImage
} from "../controllers/user.controller.js"
import { upload } from "../middlewares/upload.middleware.js"

const router = Router()

router.get("/", getUsers)
router.get("/:id", getUser)
router.post("/upload", upload.single("image"), uploadUserImage)
router.post("/", createUser)
router.delete("/:id", deleteUser)

export default router