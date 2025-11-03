import { configureStore, createSlice } from "@reduxjs/toolkit";
import adminreducer from "./adminSlice";

const initialState = {
  token: localStorage.getItem("token") || null,
  userId:localStorage.getItem('userId') || null,
  
  isAuthenticated: !!localStorage.getItem("token"),
};

const authSlice = createSlice({
  name: "auth",
  initialState: initialState,
  reducers: {
    loginSuccess: (state, action) => {
      console.log('action',action)
      state.token = action.payload.token;
      state.userId = action.payload.userId;
      state.isAuthenticated = true;
      localStorage.setItem("token", action.payload.token);
      localStorage.setItem("userId", action.payload.userId);
      console.log('from local storage user ',localStorage.getItem('userId'))
    },
    logout: (state, action) => {
      console.log('from local storage user logout ',localStorage.getItem('userId'))
      state.token = null;
      state.userId = null;
      state.isAuthenticated = false;
      localStorage.removeItem("token");
      localStorage.removeItem("userId");
    },
  },
});

const authReducer = authSlice.reducer;
const store = configureStore({
  reducer: {
    auth: authReducer,
    adminAuth:adminreducer},
});

export default store;
export const { loginSuccess, logout } = authSlice.actions;
