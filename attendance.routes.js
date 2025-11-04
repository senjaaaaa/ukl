import express from 'express'
import {
    addAttendance,
    getAllAttendance,
    getAttendanceByUser
} from '../controller/attendance.controller.js'

const app = express()

app.get("/", getAllAttendance)
app.get("/:id", getAttendanceByUser)
app.post("/add", addAttendance)


export default app