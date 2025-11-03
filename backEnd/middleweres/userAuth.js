import jwt from 'jsonwebtoken'
const JWT_TOKEN='Iamuser'

const verifyUser=(req,res,next)=>{
    console.log('from user auth')
try{
const token=req.headers.authorization?.split(' ')[1]
console.log('token from user auth')
if(!token){
    return res.status(401).json({success:false,message:'Token is missing'})
}
const decoded=jwt.verify(token,JWT_TOKEN)
req.user=decoded
next()
}catch(err){
    console.log(err)
    return res.status(500).json({success:false,message:'Internal server error'})
}
}
export default verifyUser