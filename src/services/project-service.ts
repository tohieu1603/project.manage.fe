import apiClient from "./api-client";

export interface CreateProjectRequest {
  companyName: string;
  companySize?: string;
  industry?: string;
  projectName: string;
  description?: string;
  duration?: string;
  platform?: string;
  requirements?: string;
}

export interface ProjectTask {
  id: number;
  title: string;
  description: string;
  priority: string;
  status: string;
  estimatedHours: number;
  assignee: string;
  orderIndex: number;
}

export interface Project {
  id: number;
  name: string;
  description: string | null;
  companyName: string;
  companySize: string | null;
  industry: string | null;
  duration: string | null;
  platform: string | null;
  requirements: string | null;
  aiStatus: "pending" | "processing" | "done" | "failed";
  aiProjectPlan: string | null;
  aiReport: string | null;
  estimatedPrice: string | null;
  suggestedWorkflow: string | null;
  suggestedTeamSize: string | null;
  status: string;
  tasks: ProjectTask[];
  createdAt: string;
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
}

const projectService = {
  async create(data: CreateProjectRequest): Promise<Project> {
    const res = await apiClient.post<ApiResponse<Project>>("/projects", data);
    return res.data.data;
  },

  async getAll(): Promise<Project[]> {
    const res = await apiClient.get<ApiResponse<Project[]>>("/projects");
    return res.data.data;
  },

  async getById(id: number): Promise<Project> {
    const res = await apiClient.get<ApiResponse<Project>>(`/projects/${id}`);
    return res.data.data;
  },

  async retryAi(id: number): Promise<void> {
    await apiClient.post(`/projects/${id}/retry-ai`);
  },

  async delete(id: number): Promise<void> {
    await apiClient.delete(`/projects/${id}`);
  },
};

export default projectService;
