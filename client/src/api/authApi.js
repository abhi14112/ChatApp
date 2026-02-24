import axiosInstance from './axiosInstance';

export const loginUser = (credentials) =>
  axiosInstance.post('/auth/login', credentials).then((res) => res.data);

export const registerUser = (credentials) =>
  axiosInstance.post('/auth/register', credentials).then((res) => res.data);

export const logoutUser = () =>
  axiosInstance.post('/auth/logout').then((res) => res.data);
