import express from 'express'
import {postSignup,postLogin,getUser,setProfileImage,removeProfileImage} from '../controlllers/userController.js'
const router=express.Router()
import userAuth from '../middleweres/userAuth.js'
import multer from 'multer'

const storage=multer.diskStorage({
    destination:(req,res,cb)=>{
        cb(null,'uploads/')
    },
    filename:(req,file,cb)=>{
        cb(null,Date.now()+'-'+file.originalname.replace(/\s+/g, "_")
    )
    }
})

const upload=multer({storage})

router.post('/signup',(req,res)=>postSignup(req,res))
router.post('/login',(req,res)=>postLogin(req,res))
router.get('/userData/:id',userAuth,getUser)
router.post('/image/:id',upload.single("image"),setProfileImage)
router.put('/removeImge/:id',removeProfileImage)

export default  router