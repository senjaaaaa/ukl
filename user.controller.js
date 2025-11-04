import { PrismaClient } from "@prisma/client"
import md5 from "md5"

const prisma = new PrismaClient()

export const addUser = async (req, res) => {
    try {
        const {nama, username, password, email} = req.body
        const user = await prisma.user.create({
            data : {
                nama,
                username,
                password : md5(password),
                email
            }
        })
        res.status(200).json({
            message : "User berhasil ditambahkan!",
            data : user
        })
    } catch (error) {
        res.status(500).json({message : error.message})
    }
}

export const getAllUser = async (req, res) => {
    try {
        const user = await prisma.user.findMany()
        res.status(200).json(user)
    } catch (error) {
        res.status(500).json({message : error.message})
    }
}

export const getUserById = async (req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where : {id : Number(req.params.id)}
        })
        if (!user) return res.status(404).json({message : "User tidak ditemukan!"})
        res.status(200).json(user)
    } catch (error) {
        res.status(500).json({message : error.message})
    }
}

export const updateUser = async (req, res) => {
    try {
        const {nama, username, password, role} = req.body
        const user = await prisma.user.update({
            where : {id : Number(req.params.id)},
            data : {
                nama, username,
                password : md5(password),
                role
            }
        })
        res.status(200).json({
            message : "user berhasil diubah!",
            data : user
        })
    } catch (error) {
        res.status(500).json({message : error.message})
    }
}

export const deleteUser = async (req, res) => {
    try {
        const user = await prisma.user.delete({
            where : {id : Number(req.params.id)}
        })
        res.status(200).json({
            message : "User berhasil dihapus!",
            data : user
        })
    } catch (error) {
        res.status(500).json({message : error.message})
    }
}