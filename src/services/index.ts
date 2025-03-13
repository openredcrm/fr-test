import axios from "axios";
import { API_URL } from "../config/enviroment";

export type Pagination = { page: number; limit: number };

export interface ApiResponse<T> {
  status: number;
  message: string;
  data: T;
  total?: number;
  page?: number;
  limit?: number;
}

export const api = axios.create({ baseURL: API_URL });
