import { getToken } from '@helo/auth-sdk';

// ── API Client Configuration ────────────────────────────────────────────
export interface ApiClientConfig {
    baseUrl: string;
    timeout?: number;
}

export interface ApiResponse<T> {
    data: T;
    status: number;
    message?: string;
}

export interface ApiError {
    status: number;
    message: string;
    code?: string;
}

// ── API Client ──────────────────────────────────────────────────────────
class ApiClient {
    private baseUrl: string;
    private timeout: number;

    constructor(config: ApiClientConfig) {
        this.baseUrl = config.baseUrl;
        this.timeout = config.timeout || 10000;
    }

    private async request<T>(
        method: string,
        path: string,
        body?: unknown
    ): Promise<ApiResponse<T>> {
        const token = getToken();
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), this.timeout);

        try {
            const headers: Record<string, string> = {
                'Content-Type': 'application/json',
            };

            if (token) {
                headers['Authorization'] = `Bearer ${token}`;
            }

            const response = await fetch(`${this.baseUrl}${path}`, {
                method,
                headers,
                body: body ? JSON.stringify(body) : undefined,
                signal: controller.signal,
            });

            clearTimeout(timeoutId);

            if (!response.ok) {
                const error: ApiError = {
                    status: response.status,
                    message: response.statusText,
                };
                throw error;
            }

            const data = await response.json();
            return { data, status: response.status };
        } catch (error) {
            clearTimeout(timeoutId);
            throw error;
        }
    }

    async get<T>(path: string): Promise<ApiResponse<T>> {
        return this.request<T>('GET', path);
    }

    async post<T>(path: string, body: unknown): Promise<ApiResponse<T>> {
        return this.request<T>('POST', path, body);
    }

    async put<T>(path: string, body: unknown): Promise<ApiResponse<T>> {
        return this.request<T>('PUT', path, body);
    }

    async delete<T>(path: string): Promise<ApiResponse<T>> {
        return this.request<T>('DELETE', path);
    }
}

// ── Pre-configured clients for each service ─────────────────────────────
const GATEWAY_URL = process.env.NEXT_PUBLIC_GATEWAY_URL || 'http://localhost:4000';

export const clarityApi = new ApiClient({
    baseUrl: `${GATEWAY_URL}/api/clarity`,
});

export const broadcastApi = new ApiClient({
    baseUrl: `${GATEWAY_URL}/api/broadcast`,
});

export const platformApi = new ApiClient({
    baseUrl: `${GATEWAY_URL}/api/platform`,
});

export { ApiClient };
