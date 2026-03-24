import apiClient from "./api-client";

interface ApiResponse<T> { success: boolean; data: T; }

export interface AdminStats {
  totalUsers: number;
  totalProjects: number;
  totalConversations: number;
  projectsByStatus: { status: string; count: string }[];
  projectsByAiStatus: { aiStatus: string; count: string }[];
  recentUsers: { id: number; name: string; email: string; role: string; createdAt: string }[];
  recentProjects: { id: number; name: string; companyName: string; status: string; aiStatus: string; estimatedPrice: string | null; createdAt: string }[];
}

export interface AdminUser {
  id: number;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

const adminService = {
  async getStats(): Promise<AdminStats> {
    const res = await apiClient.get<ApiResponse<AdminStats>>("/admin/stats");
    return res.data.data;
  },
  async getUsers(): Promise<AdminUser[]> {
    const res = await apiClient.get<ApiResponse<AdminUser[]>>("/admin/users");
    return res.data.data;
  },
  async getProjects() {
    const res = await apiClient.get<ApiResponse<unknown[]>>("/admin/projects");
    return res.data.data;
  },
  async deleteUser(id: number) { await apiClient.delete(`/admin/users/${id}`); },
  async deleteProject(id: number) { await apiClient.delete(`/admin/projects/${id}`); },
};

export default adminService;
