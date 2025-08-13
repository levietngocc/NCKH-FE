import { configureStore } from "@reduxjs/toolkit";
import ui from "./slices/uiSlice";
import users from "./slices/usersSlice";
import { api } from "../services/api";

export const store = configureStore({
  reducer: { ui, users, [api.reducerPath]: api.reducer },
  middleware: (getDefault) => getDefault().concat(api.middleware),
  devTools: import.meta.env.MODE !== "production",
});
