import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log('API Request:', config.method?.toUpperCase(), config.url);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const pendaftaranAPI = {
  // Submit registration data
  async submitRegistration(data) {
    try {
      const response = await api.post('/pendaftaran', {
        ...data,
        registrationId: 'REG' + Date.now(),
        status: 'pending',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      
      return {
        success: true,
        data: response.data,
        message: 'Pendaftaran berhasil dikirim'
      };
    } catch (error) {
      console.error('Registration submission failed:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Gagal mengirim pendaftaran. Silakan coba lagi.'
      };
    }
  },

  // Get all registrations (for admin)
  async getAllRegistrations(filters = {}) {
    try {
      const response = await api.get('/pendaftaran', {
        params: filters
      });
      
      return {
        success: true,
        data: response.data,
        total: response.data.length
      };
    } catch (error) {
      console.error('Failed to fetch registrations:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Gagal memuat data pendaftaran',
        data: []
      };
    }
  },

  // Get registration by ID
  async getRegistrationById(id) {
    try {
      const response = await api.get(`/pendaftaran/${id}`);
      
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      console.error('Failed to fetch registration:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Data pendaftaran tidak ditemukan'
      };
    }
  },

  // Update registration status (for admin)
  async updateRegistrationStatus(id, status, notes = '') {
    try {
      const response = await api.patch(`/pendaftaran/${id}/status`, {
        status,
        notes,
        updatedAt: new Date().toISOString()
      });
      
      return {
        success: true,
        data: response.data,
        message: 'Status pendaftaran berhasil diupdate'
      };
    } catch (error) {
      console.error('Failed to update registration status:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Gagal mengupdate status pendaftaran'
      };
    }
  },

  // Send confirmation email
  async sendConfirmationEmail(registrationId, emailData) {
    try {
      const response = await api.post('/pendaftaran/send-confirmation', {
        registrationId,
        ...emailData
      });
      
      return {
        success: true,
        message: 'Email konfirmasi berhasil dikirim'
      };
    } catch (error) {
      console.error('Failed to send confirmation email:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Gagal mengirim email konfirmasi'
      };
    }
  },

  // Export registrations to CSV
  async exportRegistrations(filters = {}) {
    try {
      const response = await api.get('/pendaftaran/export', {
        params: filters,
        responseType: 'blob'
      });
      
      // Create download link
      const blob = new Blob([response.data], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `pendaftaran-${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      
      return {
        success: true,
        message: 'Data berhasil diexport'
      };
    } catch (error) {
      console.error('Failed to export registrations:', error);
      return {
        success: false,
        message: error.response?.data?.message || 'Gagal mengexport data'
      };
    }
  }
};

// Mock data for development/testing
export const mockAPI = {
  async submitRegistration(data) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const registrationId = 'REG' + Date.now();
    
    // Store in localStorage for demo purposes
    const existingRegistrations = JSON.parse(localStorage.getItem('coolyeah-registrations') || '[]');
    const newRegistration = {
      id: registrationId,
      ...data,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    existingRegistrations.push(newRegistration);
    localStorage.setItem('coolyeah-registrations', JSON.stringify(existingRegistrations));
    
    console.log('Mock registration saved:', newRegistration);
    
    return {
      success: true,
      data: newRegistration,
      message: 'Pendaftaran berhasil dikirim'
    };
  },

  async getAllRegistrations() {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const registrations = JSON.parse(localStorage.getItem('coolyeah-registrations') || '[]');
    
    return {
      success: true,
      data: registrations,
      total: registrations.length
    };
  },

  async updateRegistrationStatus(id, status, notes = '') {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const registrations = JSON.parse(localStorage.getItem('coolyeah-registrations') || '[]');
    const index = registrations.findIndex(reg => reg.id === id);
    
    if (index !== -1) {
      registrations[index] = {
        ...registrations[index],
        status,
        notes,
        updatedAt: new Date().toISOString()
      };
      localStorage.setItem('coolyeah-registrations', JSON.stringify(registrations));
      
      return {
        success: true,
        data: registrations[index],
        message: 'Status pendaftaran berhasil diupdate'
      };
    }
    
    return {
      success: false,
      message: 'Pendaftaran tidak ditemukan'
    };
  }
};

export default api;