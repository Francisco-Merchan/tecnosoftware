import React, { useEffect, useState } from "react";
import Modal from "react-modal";
import { useUiStore } from "../hooks/useUiStore";
import { useOrdersStore } from "../hooks/useOrdersStore";
import { formModalValues } from "../helpers/formsData";
import { useAuthStore } from "../hooks/useAuthStore";

const customStyles = {
  content: {
    top: "50%",
    left: "50%",
    right: "auto",
    bottom: "auto",
    marginRight: "-50%",
    transform: "translate(-50%, -50%)",
  },
};

Modal.setAppElement("#root");

const OrderModal = () => {
  const { isModalOpen, closeModal } = useUiStore();
  const { activeUser, startSaveOrder, startClearActiveUser } = useOrdersStore();
  const [formValues, setFormValues] = useState(formModalValues);
  const { user, startLogout } = useAuthStore();

  useEffect(() => {
    if (activeUser !== null) {
      setFormValues({ ...activeUser });
    }

    setFormValues((prev) => ({
      ...prev,
      customer_name: user?.name || "",
    }));
  }, [activeUser]);

  const onInputChange = ({ target }) => {
    setFormValues({
      ...formValues,
      [target.name]: target.value,
    });
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    const save = await startSaveOrder(formValues);
    if (save) {
      setFormValues(formModalValues);
      closeModal();
    }
  };

  const onCloseModal = () => {
    closeModal();
    startClearActiveUser();
  };

  return (
    <Modal
      isOpen={isModalOpen}
      onRequestClose={onCloseModal}
      style={customStyles}
      overlayClassName="modal-fondo"
    >
      <h2 className="layout-auth-title">
        {activeUser ? "Ver Orden" : "Nueva Orden"}
      </h2>
      <form className="form" on onSubmit={onSubmit}>
        <input
          className="input-form"
          id="name"
          type="text"
          placeholder="Nombre"
          name="customer_name"
          readOnly
          // onChange={onInputChange}
          value={formValues.customer_name}
        />
        <input
          className="input-form"
          id="email"
          type="email"
          placeholder="Email"
          name="customer_email"
          onChange={onInputChange}
          value={formValues.email}
        />

        <input
          className="input-form"
          id="total"
          type="text"
          placeholder="total"
          name="total"
          onChange={onInputChange}
          value={formValues.total}
        />
        {!activeUser && (
          <input className="button-submit" type="submit" value={"CREAR"} />
        )}
      </form>
    </Modal>
  );
};

export default OrderModal;
