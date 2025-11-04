import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export const addAttendance = async (req, res) => {
    try {
        const {userId, status} = req.body
        const attendance = await prisma.attendance.create({
            data : {
                userId,
                status
            }
        })
        res.status(200).json({
            message : "Presensi berhasil ditambahkan!",
            data : attendance
        })
    } catch (error) {
        res.status(500).json({message : error.message})
    }
}

export const getAllAttendance = async (req, res) => {
    try {
        const data = await prisma.attendance.findMany(
            res.status(200).json(data)
        ) 
    } catch (error) {
        res.status(500).json({message : error.message})
    }
}

export const getAttendanceByUser = async (req, res) => {
    try {
        const {id} = req.params
        const data = await prisma.attendance.findMany({
            where : {userId : Number(id)},
            orderBy : {tanggal : "desc"}
        })
        res.status(200).json(data)
    } catch (error) {
        res.status(500).json({message : error.message})
    }
}