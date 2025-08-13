import { createSlice } from "@reduxjs/toolkit";

const slice = createSlice({
  name:"admin",
  initialState:{ sidebarOpen:true, stats:{users:0,orders:0,revenue:0} },
  reducers:{
    toggleSidebar:(s)=>{ s.sidebarOpen = !s.sidebarOpen; },
    setStats:(s,{payload})=>{ s.stats = { ...s.stats, ...payload }; },
  }
});

export const { toggleSidebar, setStats } = slice.actions;
export default slice.reducer;
