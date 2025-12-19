import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});


export interface Expense {
  _id: string;
  title: string;
  amount: number;
  category: string;
  date: string;
}

// Auth
export const loginUser = (data: {
  email: string;
  password: string;
}) => API.post("/auth/login", data);

export const registerUser = (data: {
  name: string;
  email: string;
  password: string;
}) => API.post("/auth/register", data);


export const getExpenses = () => API.get<Expense[]>("/expenses");
export const addExpense = (data: {
  title: string;
  amount: number;
  category: string;
}) => API.post("/expenses", data);

export const deleteExpense = (id: string) =>
  API.delete(`/expenses/${id}`);
