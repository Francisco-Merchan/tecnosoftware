import React, { useEffect } from "react";
import { AppLayout } from "../layout/AppLayout";
import { HeaderSection } from "../components/HeaderSection";
import OrderModal from "../components/OrderModal";
import { OrderList } from "../components/OrderList";

const AppPage = () => {
  return (
    <AppLayout>
      <HeaderSection />
      <OrderList />
      <OrderModal />
    </AppLayout>
  );
};

export default AppPage;
