import { useState, useCallback } from 'react'; 
import axios from 'axios';
import Cookies from 'js-cookie';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const api = axios.create({
  baseURL: API_URL,
});

// Interceptor para agregar el JWT (Bearer Token) a todas las peticiones
api.interceptors.request.use(config => {
  const token = Cookies.get('token');
  if (token) {
    // CORRECCIÓN CLAVE: Usamos 'x-auth-token' para que el middleware del Backend lo reconozca.
    config.headers['x-auth-token'] = token;
  }
  return config;
}, error => {
  return Promise.reject(error);
});

// Hook personalizado para consumir APIs
const useApi = (initialData = null) => {
  const [data, setData] = useState(initialData); 
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const execute = useCallback(async (method, url, payload = null) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await api({
        method: method.toLowerCase(),
        url,
        data: payload,
      });
      setData(response.data);
      setIsLoading(false);
      return response.data; 
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message;
      setError(errorMessage);
      setIsLoading(false);
      throw new Error(errorMessage);
    }
  }, []);

  return { data, isLoading, error, execute, setData };
};

export { useApi, api };