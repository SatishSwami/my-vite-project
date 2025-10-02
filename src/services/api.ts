import axios from 'axios';

// Mock mode toggle
export const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Mock responses for when backend is unavailable
const mockResponses = {
  '/auth/login': {
    token: 'mock_jwt_token',
    user: {
      id: 1,
      name: 'Demo User',
      email: 'demo@example.com',
      role: 'ulb_admin'
    }
  },
  '/societies': [
    {
      id: 1,
      name: 'Green Valley Apartments',
      qr_code: 'QR001',
      penalty_points: 15,
      reward_points: 85,
      status: 'active'
    }
  ],
  '/ai/insights': {
    summary: 'Mock AI insights: Society shows good compliance overall with 75% proper segregation rate.',
    chartData: {
      labels: ['Compliant', 'Non-Compliant'],
      datasets: [{
        label: 'Events',
        data: [75, 25],
        backgroundColor: ['#10B981', '#EF4444']
      }]
    }
  }
};

// API service functions
export const authService = {
  login: async (email: string, password: string) => {
    if (USE_MOCK) {
      return { data: mockResponses['/auth/login'] };
    }
    return apiClient.post('/auth/login', { email, password });
  },
  
  register: async (userData: any) => {
    if (USE_MOCK) {
      return { data: { message: 'User registered successfully', ...mockResponses['/auth/login'] } };
    }
    return apiClient.post('/auth/register', userData);
  }
};

export const societyService = {
  getAll: async () => {
    if (USE_MOCK) {
      return { data: mockResponses['/societies'] };
    }
    return apiClient.get('/societies');
  },
  
  getProfile: async (id: number) => {
    if (USE_MOCK) {
      return { 
        data: {
          society: mockResponses['/societies'][0],
          recentEvents: [],
          totalPenalties: 15
        }
      };
    }
    return apiClient.get(`/societies/${id}/profile`);
  }
};

export const demoService = {
  runDemo: async (societyId: number) => {
    if (USE_MOCK) {
      return { 
        data: { 
          message: 'Demo completed successfully',
          events_created: 3,
          penalty_points_added: 10
        }
      };
    }
    return apiClient.post('/demo/run', { society_id: societyId });
  }
};

export const aiService = {
  getInsights: async (societyId: number, eventWindowDays = 30) => {
    if (USE_MOCK) {
      return { data: mockResponses['/ai/insights'] };
    }
    return apiClient.post('/ai/insights', { society_id: societyId, eventWindowDays });
  },
  
  askAssistant: async (message: string, language = 'en') => {
    if (USE_MOCK) {
      const responses = {
        en: 'Mock AI response: Focus on proper waste segregation to improve compliance.',
        hi: 'मॉक एआई प्रतिक्रिया: अनुपालन में सुधार के लिए उचित कचरा पृथक्करण पर ध्यान दें।',
        pa: 'ਮਾਕ ਏਆਈ ਜਵਾਬ: ਪਾਲਣਾ ਵਿੱਚ ਸੁਧਾਰ ਲਈ ਸਹੀ ਰੱਦੀ ਵੱਖਰੇਕਰਨ ਤੇ ਧਿਆਨ ਦਿਓ।'
      };
      return { data: { response: responses[language as keyof typeof responses] || responses.en } };
    }
    return apiClient.post('/ai/assistant', { message, language });
  }
};

export const paymentService = {
  createOrder: async (societyId: number, amount: number) => {
    if (USE_MOCK) {
      return {
        data: {
          order_id: 'order_mock_123',
          amount: amount * 100,
          currency: 'INR',
          key_id: 'rzp_test_demo',
          mock: true
        }
      };
    }
    return apiClient.post('/payments/create', { society_id: societyId, amount });
  },
  
  verifyPayment: async (paymentData: any) => {
    if (USE_MOCK) {
      return { data: { message: 'Payment verified successfully (mock)', status: 'completed' } };
    }
    return apiClient.post('/payments/verify', paymentData);
  }
};

export default apiClient;