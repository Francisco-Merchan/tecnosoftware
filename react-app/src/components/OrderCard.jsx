import React from "react";
import { FaBox } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { MdEmail } from "react-icons/md";
import { MdRealEstateAgent } from "react-icons/md";
import { IoIosPricetag } from "react-icons/io";
import { useOrdersStore } from "../hooks/useOrdersStore";
import { useUiStore } from "../hooks/useUiStore";

const OrderCard = ({ user }) => {
  const { startSetActiveUser, startDeleteUser } = useOrdersStore();
  const { openModal } = useUiStore();

  const setActiveUser = (id) => {
    startSetActiveUser(id);
    openModal();
  };
  return (
    <div className="user-card">
      <FaBox size={50} />
      <div className="user-card-content animate__animated animate__fadeIn">
        <p className="user-card-name"> {user.customer_name}</p>
        <p>
          <MdEmail color="#de4137" /> {user.customer_email}
        </p>
        <p>
          <MdRealEstateAgent color="#de4137" /> {user.status}
        </p>
        <p>
         <IoIosPricetag color="#de4137" /> $ {user.total}</p>
      </div>
      <div>
        
      </div>
    </div>
  );
};

export default OrderCard;
