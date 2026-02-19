import axios from 'axios';

const api = axios.create({
    baseURL: 'http://26.96.215.166:3333'
})

export default api;