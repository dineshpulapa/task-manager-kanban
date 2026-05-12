import axios from 'axios';

const api = axios.create({
  baseURL: 'https://task-manager-kanban-1.onrender.com',
});

export default api;