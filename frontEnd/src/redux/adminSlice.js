import {createSlice} from "@reduxjs/toolkit";

const initialState= {
    token: localStorage.getItem("adminToken") || null,
    email:localStorage.getItem("adminEmail")||null,
    isAuthenticated: !!localStorage.getItem("adminToken")
  }
const adminslice = createSlice({
  name: "admin",
  initialState:initialState,
  reducers:{
    adminLoginSuccess:(state,action)=>{
       console.log('admin logged from slice') 
        state.token=action.payload.token
      
        state.email=action.payload.email
        state.isAuthenticated=true
        localStorage.setItem("adminToken",action.payload.token)
        localStorage.setItem("adminEmail",action.payload.email)
          console.log('admin token from slice',state.token)
          console.log('admin token local storage from slice',localStorage.getItem("adminToken"))
    },
    adminlogout:(state,action)=>{
        console.log('admin logouted from slice')
        state.token=null
        state.email=null
        state.isAuthenticated=false
        localStorage.removeItem("adminToken")
        localStorage.removeItem("adminEmail")
    }
  }
});
export const {adminLoginSuccess,adminlogout}=adminslice.actions
export default adminslice.reducer

