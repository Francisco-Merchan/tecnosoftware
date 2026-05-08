import {
  DIFFERENT_PASSWORD,
  INVALID_EMAIL,
  INVALID_NAME,
  INVALID_PASSWORD,
  INVALID_PHONE,
} from "./messageErrors";

export const formLoginData = {
  email: "",
  password: "",
};

export const formLoginValidations = {
  email: [(value) => value?.includes("@"), INVALID_EMAIL],
  password: [(value) => value?.length >= 6, INVALID_PASSWORD],
};

export const fromRegisterData = {
  name: "",
  email: "",
  password: "",
};

export const formRegisterValidations = {
  name: [(value) => value?.length >= 3, INVALID_NAME],
  email: [(value) => value?.includes("@"), INVALID_EMAIL],
  password: [(value) => value?.length >= 6, INVALID_PASSWORD],
};

export const formModalValues = {
  customer_name: "",
  customer_email: "",
  status: "pending",
  total: "",
};
