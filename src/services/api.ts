import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const githubService = {
  getRepos: async (username?: string) => {
    const params = username ? { username } : {};
    const response = await api.get('/repos', { params });
    return response.data;
  },
  createIssue: async (data: { owner: string; repo: string; title: string; body?: string }) => {
    const response = await api.post('/create-issue', data);
    return response.data;
  },
};

export default api;
