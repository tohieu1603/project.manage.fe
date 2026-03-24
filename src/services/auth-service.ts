import apiClient from "./api-client";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  company?: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  success: boolean;
  data: User;
}

const authService = {
  /* Login — token set via HttpOnly cookie by server */
  async login(data: LoginRequest): Promise<User> {
    const res = await apiClient.post<AuthResponse>("/auth/login", data);
    /* Store user info (not token) in localStorage for UI */
    if (res.data.success && res.data.data) {
      localStorage.setItem("user", JSON.stringify(res.data.data));
    }
    return res.data.data;
  },

  /* Register */
  async register(data: RegisterRequest): Promise<User> {
    const res = await apiClient.post<AuthResponse>("/auth/register", data);
    if (res.data.success && res.data.data) {
      localStorage.setItem("user", JSON.stringify(res.data.data));
    }
    return res.data.data;
  },

  /* Logout — clear cookie + localStorage */
  async logout() {
    try {
      await apiClient.post("/auth/logout");
    } catch {
      /* ignore */
    }
    localStorage.removeItem("user");
    window.location.href = "/login";
  },

  /* Get current user from localStorage */
  getUser(): User | null {
    if (typeof window === "undefined") return null;
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  },

  isAuthenticated(): boolean {
    return !!this.getUser();
  },
};

export default authService;
