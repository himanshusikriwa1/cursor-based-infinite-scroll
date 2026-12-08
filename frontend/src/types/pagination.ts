
import { Employee } from "./employee";

export interface EmployeePageResponse {
  content: Employee[];
  nextCursor: number | null;
  hasMore: boolean;
}
