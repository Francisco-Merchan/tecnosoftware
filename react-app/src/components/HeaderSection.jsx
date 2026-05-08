import React from "react";
import { IoPersonAdd } from "react-icons/io5";
import { useUiStore } from "../hooks/useUiStore";

export const HeaderSection = () => {
  const { openModal } = useUiStore();

  return (
    <div className="header-section animate__animated animate__fadeIn">

      <button className="button-add" onClick={openModal}>
        {" "}
        <IoPersonAdd size={20} style={{ margin: "0 0.2rem" }} /> Nueva Órden
      </button>
    </div>
  );
};
