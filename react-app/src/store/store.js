import { configureStore } from "@reduxjs/toolkit";
import { authSlice } from "./auth/authSlice";
import { orderSlice } from "./users/orderSlice";
import { uiSlice } from "./ui/uiSlice";

export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    orders: orderSlice.reducer,
    ui: uiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});
