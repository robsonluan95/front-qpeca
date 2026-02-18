import api from './api';

export interface User {
    id: string;
    name: string;
    email: string;
    role?: string;
}

export interface AuthResponse {
    token: string;
    id: string;
    name: string;
    email: string;
    role: string;
}

const TOKEN_KEY = '@QPeca:token';
const USER_KEY = '@QPeca:user';

export const authService = {
    async login(email: string, password: string): Promise<AuthResponse> {
        const response = await api.post<AuthResponse>('/session', {
            email,
            password,
        });

        const { token, id, name, email: userEmail, role } = response.data;

        const userData = { id, name, email: userEmail, role };

        localStorage.setItem(TOKEN_KEY, token);
        localStorage.setItem(USER_KEY, JSON.stringify(userData));

        api.defaults.headers.authorization = `Bearer ${token}`;

        return response.data;
    },

    logout() {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
        delete api.defaults.headers.authorization;
    },

    getCurrentUser(): User | null {
        const user = localStorage.getItem(USER_KEY);
        return user ? JSON.parse(user) : null;
    },

    getToken(): string | null {
        return localStorage.getItem(TOKEN_KEY);
    },

    isAuthenticated(): boolean {
        return !!this.getToken();
    },

    isAdmin(): boolean {
        const user = this.getCurrentUser();
        return user?.role === 'ADMIN';
    }
};
