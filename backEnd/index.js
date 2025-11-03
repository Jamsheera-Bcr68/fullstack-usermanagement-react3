import express from 'express'
import connectDb from  './config/db.js'
import dotenv from "dotenv";
import cors from "cors";
import path from 'path'
import UserRouter from './Routes/user.js';
import AdminRouter from './Routes/admin.js'
import { fileURLToPath } from 'url';

dotenv.config()

connectDb()
 const app=express()
app.use(cors())
app.use(express.json())

const __fileName=fileURLToPath(import.meta.url)
const __dirname=path.dirname(__fileName)
app.use('/uploads',express.static(path.join(__dirname,'uploads')))
 app.use('/user',UserRouter)
 app.use('/admin',AdminRouter)


 
 app.listen(7000,()=>console.log('server listening'))

