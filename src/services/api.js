import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1'

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
})

export const orderAPI = {
  // Fixed: Now accepts and passes params to backend
  async getOrders(params) {
    try {
      const response = await api.get('/orders', { params })
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  },

  async createOrder(orderData) {
    try {
      const response = await api.post('/orders', orderData)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  },

  async updateOrderStatus(orderId, status) {
    try {
      const response = await api.patch(`/orders/${orderId}`, { status })
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  }
}

export default api
