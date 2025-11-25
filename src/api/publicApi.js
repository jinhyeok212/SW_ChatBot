import axios from 'axios';
import api from './axiosInstance'; // baseURL 재사용 목적

// baseURL만 동일하게, Authorization 인터셉터는 제외
const publicApi = axios.create({
  baseURL: api.defaults.baseURL, // axiosInstance에 설정한 baseURL을 그대로 사용
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
  validateStatus: () => true, // 4xx도 catch로만 가지 않게
});

export default publicApi;
