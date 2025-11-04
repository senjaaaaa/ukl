import express from 'express'
import userRoute from './routes/user.routes.js'
import attendanceRoute from './routes/attendance.routes.js'

const app = express()
const port = 2000

app.use(express.json())
app.use('/api/user', userRoute)
app.use('/api/attendance', attendanceRoute)
app.listen(port, () => {
    console.log("running on port " + port);
})