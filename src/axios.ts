import axios, {
  AxiosError,
  AxiosHeaders,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";
import { API_BASE_URL } from "./consts";
import { toast } from "sonner";

// Define the structure of the error response data
export interface ErrorResponseData {
  message?: string;
  // Add other fields if needed, for example:
  status?: string;
  // code?: number;
}

export const apiInstance = axios.create({
  baseURL: `${API_BASE_URL}/api/v1`,
  withCredentials: true,
});

// ===============================
// Request Interceptor
// ===============================
apiInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem("token");

    if (token) {
      // Proper way to set Authorization header using AxiosHeaders methods
      config.headers = config.headers ?? new AxiosHeaders();
      config.headers.set("Authorization", `Bearer ${token}`);
    } else if (config.headers?.Authorization) {
      config.headers.delete("Authorization");
    }

    return config;
  },
  (error: AxiosError) => Promise.reject(error)
);

// ===============================
// Response Interceptor
// ===============================
apiInstance.interceptors.response.use(
  (response: AxiosResponse) => response,

  (error: AxiosError<ErrorResponseData>) => {
    const status = error.response?.status;
    const message = error.response?.data?.message || "Something went wrong";

    // -------- 401 Unauthorized --------
    if (status === 401) {
      localStorage.clear();
      window.location.reload();
      return Promise.reject(error);
    }

    // -------- 403 Forbidden --------
    if (status === 403) {
      toast.error(message);
      return Promise.reject(error);
    }

    // -------- 500 Server Error for GET only --------
    if (status === 500 && error.config?.method?.toLowerCase() === "get") {
      toast.error(message);
      return Promise.reject(error);
    }

    return Promise.reject(error);
  }
);

export const api = apiInstance;
