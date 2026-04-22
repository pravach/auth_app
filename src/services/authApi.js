import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000",
});

export const registerUser = async (data) => {
  const res = await API.post("/users", data);
  return res.data;
};

export const loginUser = async (email) => {
  const res = await API.get(`/users?email=${email}`);
  return res.data;
};

export const getUserById = async (id) => {
  const res = await API.get(`/users/${id}`);
  return res.data;
};

export const checkUsernameExists = async (username) => {
  const res = await API.get(`/users?username=${username}`);
  return res.data;
};