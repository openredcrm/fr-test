import axios from "axios";

const API_URL = "http://localhost:3000/roles";

export const fetcher = {
  get: async (url: string) => {
    const response = await axios.get(API_URL + url);
    return response.data;
  },
  post: async (url: string, data: any) => {
    const response = await axios.post(API_URL + url, data);
    return response.data;
  },
  delete: async (url: string) => {
    await axios.delete(API_URL + url);
  }
};
