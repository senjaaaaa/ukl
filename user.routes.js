import express from 'express'
import {
    addUser,
    getAllUser,
    getUserById,
    updateUser,
    deleteUser
} from '../controller/user.controller.js'

const app = express()

app.get("/", getAllUser)
app.get("/:id", getUserById)
app.post("/add", addUser)
app.put("/update/:id", updateUser)
app.delete("/delete/:id", deleteUser)

export default app