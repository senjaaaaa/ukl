import { PrismaClient } from "@prisma/client"
import md5 from "md5"
import jwt from 'jsonwebtoken'

const prisma = new PrismaClient()
const secretKey = 'ukl'

export const authenticate = async (req, res) => {
    const { username, password } = req.body
    try {
        const userCek = await prisma.user.findUnique({
            where : {
                username : username,
                password : md5(password)
            }
        })
        if (userCek) {
            const payload = JSON.stringify(userCek)
            const token = jwt.sign(payload, secretKey)
            res.status(200).json({
                success : true,
                logged : true,
                message : 'Login success!',
                token : token,
                data : userCek
            })
        } else {
            res.status(404).json({
                success : false,
                logged : false,
                message : 'Invalid username or password!'
            })
        }
    } catch (error) {
        console.log(error)
        res.status(500).json({
            message : error.message
        })
    }
}

export const authorize = async (req, res, next) => {
    try {
        const authHeader = req.headers['authorization']
        console.log("cek authHeader " + authHeader);
        if (authHeader) {
            const token = authHeader.split(' ')[1]
            const verifiedUser = jwt.verify(token, secretKey)
            if (!verifiedUser) {
                res.json({
                    success : false,
                    auth : false,
                    message : "Cannot permission to access"
                })
            }
            else {
                req.user = verifiedUser
                next()
            }
        } else {
            res.json({
                success : false,
                message : "Cannot permission to access"
            })
        }
    } catch (error) {
        console.log(error)
    }
}