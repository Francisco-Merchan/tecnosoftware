import { createSlice } from "@reduxjs/toolkit";

export const orderSlice = createSlice({
  name: "users",

  initialState: {
    isLoading: false,
    orders: [],
    activeUser: null,
  },

  reducers: {
    onLoadUsers: (state) => {
      state.isLoading = !state.isLoading;
    },

    setUsers: (state, { payload = [] }) => {
      state.isLoading = false;
      state.orders = payload;
    },

    clearActiveUser: (state) => {
      state.activeUser = null;
    },

    onSetActiveUser: (state, { payload }) => {
      state.activeUser = payload;
    },

    onDeleteUser: (state, { payload }) => {
      state.isLoading = false;
      state.orders = state.orders.filter((order) => order.id !== payload);
    },

    onUpdateUser: (state, { payload }) => {
      state.isLoading = false;
      state.activeUser = null;
      state.orders = state.orders.map((order) =>
        order.id === payload.id ? payload : order
      );
    },
  },
});

export const {
  onLoadUsers,
  setUsers,
  clearActiveUser,
  onSetActiveUser,
  onUpdateUser,
  onDeleteUser,
} = orderSlice.actions;
