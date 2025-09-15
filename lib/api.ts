interface LoginRequest {
  email: string
  password: string
}

interface RegisterRequest {
  email: string
  password: string
  full_name: string
  role: string
}

interface AuthResponse {
  access_token: string
  refresh_token: string
  user: {
    id: string
    email: string
    full_name: string
    role: string
  }
}

interface Contract {
  _id?: string
  type: string
  language: string
  landlord: {
    name: string
    address: string
    phone: string
    email: string
  }
  tenant: {
    name: string
    address: string
    phone: string
    email: string
  }
  property: {
    address: string
    description: string
  }
  terms: {
    startDate: string
    duration: string
    rent: number
    deposit: number
    paymentDay: number
  }
  createdAt?: string
  updatedAt?: string
}

class ApiClient {
  private baseUrl = "/api"

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const token = localStorage.getItem("access_token")

    const config: RequestInit = {
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    }

    const response = await fetch(`${this.baseUrl}${endpoint}`, config)

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: "Network error" }))
      throw new Error(error.message || `HTTP error! status: ${response.status}`)
    }

    return response.json()
  }

  // Auth methods
  async login(data: LoginRequest): Promise<AuthResponse> {
    return this.request<AuthResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async register(data: RegisterRequest): Promise<AuthResponse> {
    return this.request<AuthResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async logout(): Promise<void> {
    await this.request("/auth/logout", { method: "POST" })
    localStorage.removeItem("access_token")
    localStorage.removeItem("refresh_token")
    localStorage.removeItem("user")
  }

  async getProfile(): Promise<AuthResponse["user"]> {
    return this.request<AuthResponse["user"]>("/auth/me")
  }

  // Contract methods
  async getContracts(): Promise<Contract[]> {
    return this.request<Contract[]>("/contracts")
  }

  async getContract(id: string): Promise<Contract> {
    return this.request<Contract>(`/contracts/${id}`)
  }

  async createContract(data: Omit<Contract, "_id" | "createdAt" | "updatedAt">): Promise<Contract> {
    return this.request<Contract>("/contracts", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async updateContract(id: string, data: Partial<Contract>): Promise<Contract> {
    return this.request<Contract>(`/contracts/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    })
  }

  async deleteContract(id: string): Promise<void> {
    return this.request(`/contracts/${id}`, { method: "DELETE" })
  }
}

export const apiClient = new ApiClient()
export type { Contract, AuthResponse, LoginRequest, RegisterRequest }
