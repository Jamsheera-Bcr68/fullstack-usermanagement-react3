import { useSelector } from "react-redux"
import { Navigate } from "react-router-dom"


function UserProtected({children}){
console.log('from user protedted')

const isAuthenticated=useSelector((state)=>state.auth.isAuthenticated)
if(!isAuthenticated)return <Navigate to={'/user/login'} replace/>
else return children
}
export default UserProtected