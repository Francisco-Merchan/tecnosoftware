import React, { useEffect } from "react";
import { useOrdersStore } from "../hooks/useOrdersStore";
import AlertMessage from "./AlertMessage";
import OrderCard from "./OrderCard";

export const OrderList = () => {
  const { orders, startgetOrders } = useOrdersStore();

  useEffect(() => {
    startgetOrders();
  }, []);

  return (
    <div className="cards-container animate__animated animate__fadeIn">
      {orders.length === 0 ? (
        <AlertMessage />
      ) : (
        orders.map((user) => <OrderCard key={user.id} user={user} />)
      )}
    </div>
  );
};
