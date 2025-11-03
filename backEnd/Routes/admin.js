import express from 'express'
import { postLogin,getUsers,blockUser,unblockUser,addUser,getUser,editUser } from '../controlllers/adminController.js'
const router=express.Router()
import adminAuth from '../middleweres/adminAuth.js'

router.post('/login',(req,res)=>postLogin(req,res))
router.get('/users',adminAuth,getUsers)
router.put('/blockUser',(req,res)=>blockUser(req,res))
router.put('/unblockUser',(req,res)=>unblockUser(req,res))
router.post('/addUser',(req,res)=>addUser(req,res))
router.get('/user/:id',(req,res)=>getUser(req,res))
router.put('/edituser/:id',(req,res)=>editUser(req,res))



export default router