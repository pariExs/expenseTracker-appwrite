import { createSlice } from "@reduxjs/toolkit";

let initialState={
    status:false,
    userData:null
}

let authSlice=createSlice({
    name:"auth",
    initialState,
    reducers:{
        login:(state,action)=>{
            state.status=true,
            state.userData=action.payload
        },
        logout:(state)=>{
            state.status=false,
            state.userData=null
        }
    }
})

export let{login,logout}=authSlice.actions
export default authSlice.reducer