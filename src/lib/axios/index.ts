import { useUserStore } from '@/store/user';
import { notifications } from '@mantine/notifications';
import axios from 'axios';
const logout = useUserStore.getState().logout;

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token if needed
axiosInstance.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

axiosInstance.interceptors.request.use(config => {
  const token = useUserStore.getState().userInfo?.token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});



axiosInstance.interceptors.response.use(
  (res) => res,
  (err) => {
    // const logout = useUserStore.getState().logout;
    if (err.response) {
      const data = err.response.data;
      const status = err.response.status;
      const apiStatus = err.response.data.status;
      console.log("error response", err)
      console.error('Response error:', apiStatus, data);
      if (status === 401 && (apiStatus === "1004" || apiStatus === "1005")) {
        console.log('INVALID TOKEN!!!')
        logout();
        notifications.show({
          title: 'Caution!',
          message: data.data.message,
          color: 'orange',
          position: 'top-right'
        });
        
      }
    }
    return Promise.reject(err);
  }
);

export default axiosInstance;
