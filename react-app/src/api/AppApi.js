import axios from "axios";
import { getEnvVariables } from "../helpers/getEnvVariables";

const { APP_API_URL } = getEnvVariables();

const AppApi = axios.create({
  baseURL: APP_API_URL,
});

AppApi.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  config.headers = {
    ...config.headers,
    Authorization: `Bearer ${token}`,
  };

  return config;
});

export default AppApi;
