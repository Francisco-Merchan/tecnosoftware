import React from "react";
import AppApi from "../api/AppApi";
import { useDispatch, useSelector } from "react-redux";
import {
  clearActiveUser,
  onDeleteUser,
  onLoadUsers,
  onSetActiveUser,
  onUpdateUser,
  setUsers,
} from "../store/users/orderSlice";
import toast from "react-hot-toast";
import { onLogout } from "../store/auth/authSlice";

export const useOrdersStore = () => {
  const { isLoading, orders, activeUser } = useSelector((state) => state.orders);
  const dispatch = useDispatch();

  const startgetOrders = async () => {
    try {
      const { data } = await AppApi.get("/orders");
      dispatch(setUsers(data.data));
    } catch ({ response: { data, status } }) {
      if (status === 401 || status === 500) dispatch(onLogout());
      toast.error(data.message);
    }
  };

  const startSaveOrder = async (userValues) => {
    dispatch(onLoadUsers());
    try {
      if (userValues.id) {
        const { data } = await AppApi.put(
          `/users/${userValues.id}`,
          userValues
        );
        dispatch(onUpdateUser(data.user));
        toast.success(data.message);
        return true;
      }

      const {
        data: { message },
      } = await AppApi.post("/orders", userValues);
      const { data } = await AppApi.get("/orders");
      toast.success(message);
      dispatch(setUsers(data.data));
      return true;
    } catch ({ response: { data, status } }) {
      dispatch(onLoadUsers());
      if (status === 401 || status === 500) dispatch(onLogout());
      toast.error(data.message);
    }
  };


  return {
    orders,
    isLoading,
    activeUser,

    startgetOrders,
    startSaveOrder,
  };
};
