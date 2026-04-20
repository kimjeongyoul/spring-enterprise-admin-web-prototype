const API_BASE_URL = 'http://localhost:8080/api/v1';
let authToken = '';

const api = {
    async login(userId, password) {
        const response = await fetch(`${API_BASE_URL}/public/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId, password })
        });
        const data = await response.json();
        authToken = data.accessToken;
        return data;
    },

    async getStats() {
        const response = await fetch(`${API_BASE_URL}/private/dashboard/stats`, {
            headers: { 'Authorization': `Bearer ${authToken}` }
        });
        return await response.json();
    },

    async getOrders() {
        // 실제로는 페이징 API 호출
        const response = await fetch(`${API_BASE_URL}/private/orders/me?page=0&size=10`, {
            headers: { 'Authorization': `Bearer ${authToken}` }
        });
        return await response.json();
    }
};
