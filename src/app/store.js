import { configureStore, combineReducers } from "@reduxjs/toolkit";
import user from "../features/user/userSlice";
import admin from "../features/admin/adminSlice";

export const store = configureStore({
  reducer: combineReducers({ user, admin }),
});
