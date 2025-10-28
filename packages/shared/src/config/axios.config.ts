import axios, {
  AxiosInstance,
  AxiosError,
  InternalAxiosRequestConfig,
} from "axios";
import { Cookies } from "react-cookie";

const cookies = new Cookies();
const API_URL = process.env.NEXT_PUBLIC_API_URL;

const unauthorizedAxiosInstance: AxiosInstance = axios.create({
  baseURL: API_URL,
});

const authorizedAxiosInstance: AxiosInstance = axios.create({
  baseURL: API_URL,
});

authorizedAxiosInstance.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const token = cookies.get("accessToken");

    if (token && config.headers) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }

    const isFormData = config.data instanceof FormData;
    if (!isFormData && config.headers) {
      config.headers["Content-Type"] = "application/json";
    }

    return config;
  },
  (error) => Promise.reject(error)
);



export const unauthorizedAPI = unauthorizedAxiosInstance;
export const authorizedAPI = authorizedAxiosInstance;