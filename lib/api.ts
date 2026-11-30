export class ApiClient {
  public baseUrl: string;
  private tokenKey = 'siteup_auth_token';

  constructor(baseUrl?: string) {
    this.baseUrl =
      baseUrl ||
      process.env.NEXT_PUBLIC_API_URL ||
      'http://localhost:5000/api';
  }

  // Token Helpers (Cookie only)
  public getToken(): string | null {
    if (typeof document === 'undefined') return null;
    const match = document.cookie
      .split('; ')
      .find((row) => row.startsWith(`${this.tokenKey}=`));
    return match ? decodeURIComponent(match.split('=')[1]) : null;
  }

  public setToken(token: string): void {
    if (typeof document !== 'undefined') {
      const maxAge = 7 * 24 * 60 * 60; // 7 days
      document.cookie = `${this.tokenKey}=${encodeURIComponent(token)}; path=/; max-age=${maxAge}; SameSite=Lax`;
    }
  }

  public clearToken(): void {
    if (typeof document !== 'undefined') {
      document.cookie = `${this.tokenKey}=; path=/; max-age=0; SameSite=Lax`;
    }
  }

  private getHeaders(): Record<string, string> {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    const token = this.getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    return headers;
  }

  // Auth
  public async signup(payload: {
    name: string;
    email: string;
    password: string;
    company?: string;
  }): Promise<any> {
    const res = await fetch(`${this.baseUrl}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      throw new Error(json?.error?.details?.[0] || json?.error?.message || json?.message || 'Signup failed');
    }
    if (json.data?.token) {
      this.setToken(json.data.token);
    }
    return json.data;
  }

  public async login(payload: { email: string; password: string }): Promise<any> {
    const res = await fetch(`${this.baseUrl}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      throw new Error(json?.error?.details?.[0] || json?.error?.message || json?.message || 'Login failed');
    }
    if (json.data?.token) {
      this.setToken(json.data.token);
    }
    return json.data;
  }

  public async logout(): Promise<void> {
    try {
      await fetch(`${this.baseUrl}/auth/logout`, {
        method: 'POST',
        headers: this.getHeaders(),
      });
    } finally {
      this.clearToken();
    }
  }

  public async getCurrentUser(): Promise<any> {
    const res = await fetch(`${this.baseUrl}/auth/me`, {
      headers: this.getHeaders(),
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      throw new Error(json?.error?.message || json?.message || 'Failed to fetch current user');
    }
    return json.data;
  }

  // Users
  public async getProfile(): Promise<any> {
    const res = await fetch(`${this.baseUrl}/users/profile`, {
      headers: this.getHeaders(),
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      throw new Error(json?.error?.message || json?.message || 'Failed to get profile');
    }
    return json.data;
  }

  public async updateProfile(data: {
    name?: string;
    avatarUrl?: string;
    company?: string;
  }): Promise<any> {
    const res = await fetch(`${this.baseUrl}/users/profile`, {
      method: 'PATCH',
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      throw new Error(json?.error?.message || json?.message || 'Failed to update profile');
    }
    return json.data;
  }

  public async deactivateAccount(): Promise<any> {
    const res = await fetch(`${this.baseUrl}/users/deactivate`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      throw new Error(json?.error?.message || json?.message || 'Failed to deactivate account');
    }
    this.clearToken();
    return json;
  }

  // Projects
  public async getProjects(params?: {
    page?: number;
    limit?: number;
    search?: string;
  }): Promise<any> {
    const query = new URLSearchParams();
    if (params?.page) query.set('page', String(params.page));
    if (params?.limit) query.set('limit', String(params.limit));
    if (params?.search) query.set('search', params.search);
    const qs = query.toString();

    const res = await fetch(`${this.baseUrl}/projects${qs ? `?${qs}` : ''}`, {
      headers: this.getHeaders(),
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      throw new Error(json?.error?.message || json?.message || 'Failed to fetch projects');
    }
    return json.data;
  }

  public async getProjectById(projectId: string): Promise<any> {
    const res = await fetch(`${this.baseUrl}/projects/${projectId}`, {
      headers: this.getHeaders(),
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      throw new Error(json?.error?.message || json?.message || 'Failed to fetch project');
    }
    return json.data;
  }

  public async createProject(payload: {
    name: string;
    websiteUrl: string;
    websiteType?: string;
    targetAudience?: string;
    targetLocation?: string;
    keywords?: string[];
    competitors?: string[];
    jobType?: string;
  }): Promise<any> {
    const res = await fetch(`${this.baseUrl}/projects`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      throw new Error(json?.error?.details?.[0] || json?.error?.message || json?.message || 'Failed to create project');
    }
    return json.data;
  }

  public async updateProject(projectId: string, payload: Record<string, any>): Promise<any> {
    const res = await fetch(`${this.baseUrl}/projects/${projectId}`, {
      method: 'PATCH',
      headers: this.getHeaders(),
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      throw new Error(json?.error?.message || json?.message || 'Failed to update project');
    }
    return json.data;
  }

  public async deleteProject(projectId: string): Promise<any> {
    const res = await fetch(`${this.baseUrl}/projects/${projectId}`, {
      method: 'DELETE',
      headers: this.getHeaders(),
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      throw new Error(json?.error?.message || json?.message || 'Failed to delete project');
    }
    return json;
  }

  // Audits
  public async createAudit(
    projectId: string,
    jobType: 'FULL_AUDIT' | 'OBSERVER' = 'FULL_AUDIT'
  ): Promise<any> {
    const res = await fetch(`${this.baseUrl}/audits`, {
      method: 'POST',
      headers: this.getHeaders(),
      body: JSON.stringify({ projectId, jobType }),
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      throw new Error(json?.error?.message || json?.message || 'Failed to create audit');
    }
    return json.data;
  }

  public async getAudits(projectId?: string): Promise<any> {
    const url = projectId
      ? `${this.baseUrl}/audits?projectId=${projectId}`
      : `${this.baseUrl}/audits`;
    const res = await fetch(url, { headers: this.getHeaders() });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      throw new Error(json?.error?.message || json?.message || 'Failed to fetch audits');
    }
    return json.data;
  }

  public async getAuditById(auditId: string): Promise<any> {
    const res = await fetch(`${this.baseUrl}/audits/${auditId}`, {
      headers: this.getHeaders(),
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      throw new Error(json?.error?.message || json?.message || 'Failed to fetch audit');
    }
    return json.data;
  }

  public async getAuditProgress(auditId: string): Promise<any> {
    const res = await fetch(`${this.baseUrl}/audits/${auditId}/progress`, {
      headers: this.getHeaders(),
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      throw new Error(json?.error?.message || json?.message || 'Failed to fetch audit progress');
    }
    return json.data;
  }

  public async getAuditResults(auditId: string): Promise<any> {
    const res = await fetch(`${this.baseUrl}/audits/${auditId}/results`, {
      headers: this.getHeaders(),
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      throw new Error(json?.error?.message || json?.message || 'Failed to fetch audit results');
    }
    return json.data;
  }

  public async retryAudit(auditId: string): Promise<any> {
    const res = await fetch(`${this.baseUrl}/audits/${auditId}/retry`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      throw new Error(json?.error?.message || json?.message || 'Failed to retry audit');
    }
    return json.data;
  }

  public async cancelAudit(auditId: string): Promise<any> {
    const res = await fetch(`${this.baseUrl}/audits/${auditId}/cancel`, {
      method: 'POST',
      headers: this.getHeaders(),
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      throw new Error(json?.error?.message || json?.message || 'Failed to cancel audit');
    }
    return json.data;
  }

  // Dashboard & Health
  public async getDashboardSummary(): Promise<any> {
    const res = await fetch(`${this.baseUrl}/dashboard/summary`, {
      headers: this.getHeaders(),
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      throw new Error(json?.error?.message || json?.message || 'Failed to fetch dashboard summary');
    }
    return json.data;
  }

  public async getHealth(): Promise<any> {
    const res = await fetch(`${this.baseUrl}/health`);
    const json = await res.json();
    if (!res.ok || json.success === false) {
      throw new Error(json?.error?.message || json?.message || 'Health check failed');
    }
    return json.data;
  }

  // Admin
  public async getAdminDashboard(): Promise<any> {
    const res = await fetch(`${this.baseUrl}/admin/dashboard`, {
      headers: this.getHeaders(),
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      throw new Error(json?.error?.message || json?.message || 'Failed to fetch admin dashboard');
    }
    return json.data;
  }

  public async getAdminUsers(params?: {
    page?: number;
    limit?: number;
    role?: string;
    isActive?: boolean;
    search?: string;
  }): Promise<any> {
    const query = new URLSearchParams();
    if (params?.page) query.set('page', String(params.page));
    if (params?.limit) query.set('limit', String(params.limit));
    if (params?.role) query.set('role', params.role);
    if (params?.isActive !== undefined) query.set('isActive', String(params.isActive));
    if (params?.search) query.set('search', params.search);
    const qs = query.toString();

    const res = await fetch(`${this.baseUrl}/admin/users${qs ? `?${qs}` : ''}`, {
      headers: this.getHeaders(),
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      throw new Error(json?.error?.message || json?.message || 'Failed to fetch admin users');
    }
    return json.data;
  }

  public async getAdminUserDetails(userId: string): Promise<any> {
    const res = await fetch(`${this.baseUrl}/admin/users/${userId}`, {
      headers: this.getHeaders(),
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      throw new Error(json?.error?.message || json?.message || 'Failed to fetch user details');
    }
    return json.data;
  }

  public async updateUserStatus(userId: string, isActive: boolean): Promise<any> {
    const res = await fetch(`${this.baseUrl}/admin/users/${userId}/status`, {
      method: 'PATCH',
      headers: this.getHeaders(),
      body: JSON.stringify({ isActive }),
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      throw new Error(json?.error?.message || json?.message || 'Failed to update user status');
    }
    return json.data;
  }

  public async updateUserRole(userId: string, role: 'USER' | 'ADMIN'): Promise<any> {
    const res = await fetch(`${this.baseUrl}/admin/users/${userId}/role`, {
      method: 'PATCH',
      headers: this.getHeaders(),
      body: JSON.stringify({ role }),
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      throw new Error(json?.error?.message || json?.message || 'Failed to update user role');
    }
    return json.data;
  }

  public async getAdminProjects(params?: {
    page?: number;
    limit?: number;
    search?: string;
  }): Promise<any> {
    const query = new URLSearchParams();
    if (params?.page) query.set('page', String(params.page));
    if (params?.limit) query.set('limit', String(params.limit));
    if (params?.search) query.set('search', params.search);
    const qs = query.toString();

    const res = await fetch(`${this.baseUrl}/admin/projects${qs ? `?${qs}` : ''}`, {
      headers: this.getHeaders(),
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      throw new Error(json?.error?.message || json?.message || 'Failed to fetch admin projects');
    }
    return json.data;
  }

  public async getAdminAudits(params?: {
    page?: number;
    limit?: number;
    status?: string;
    projectId?: string;
  }): Promise<any> {
    const query = new URLSearchParams();
    if (params?.page) query.set('page', String(params.page));
    if (params?.limit) query.set('limit', String(params.limit));
    if (params?.status) query.set('status', params.status);
    if (params?.projectId) query.set('projectId', params.projectId);
    const qs = query.toString();

    const res = await fetch(`${this.baseUrl}/admin/audits${qs ? `?${qs}` : ''}`, {
      headers: this.getHeaders(),
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      throw new Error(json?.error?.message || json?.message || 'Failed to fetch admin audits');
    }
    return json.data;
  }

  public async getAuditFailure(auditId: string): Promise<any> {
    const res = await fetch(`${this.baseUrl}/admin/audits/${auditId}/failure`, {
      headers: this.getHeaders(),
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      throw new Error(json?.error?.message || json?.message || 'Failed to fetch audit failure');
    }
    return json.data;
  }

  public async getAdminQueues(): Promise<any> {
    const res = await fetch(`${this.baseUrl}/admin/queues`, {
      headers: this.getHeaders(),
    });
    const json = await res.json();
    if (!res.ok || json.success === false) {
      throw new Error(json?.error?.message || json?.message || 'Failed to fetch admin queues');
    }
    return json.data;
  }
}

export const api = new ApiClient();
export default api;
