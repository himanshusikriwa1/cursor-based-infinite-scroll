
import axios from "axios";
import API_URL from "../config/api";
import { EmployeePageResponse } from "../types/pagination";

const employeeApi = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

export const getEmployees = async (
  cursor: number,
  limit: number
): Promise<EmployeePageResponse> => {
  const response = await employeeApi.get<EmployeePageResponse>(
    "/api/employees/cursor",
    {
      params: {
        cursor,
        limit,
      },
    }
  );

  return response.data;
};
