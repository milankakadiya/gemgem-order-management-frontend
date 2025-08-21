import { orderAPI } from '@/services/api.js'
import { defineStore } from 'pinia'

export const useOrdersStore = defineStore('orders', {
  state: () => ({
    orders: [],
    statistics: null,
    loading: false,
    error: null,
    success: null
  }),

  getters: {
    pendingOrders: (state) => state.orders.filter(order => order.status === 'pending'),
    paidOrders: (state) => state.orders.filter(order => order.status === 'paid'),
    cancelledOrders: (state) => state.orders.filter(order => order.status === 'cancelled'),

    totalOrders: (state) => state.orders.length,

    recentOrders: (state) => {
      return [...state.orders]
        .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
        .slice(0, 5)
    }
  },

  actions: {
    // Load all orders
    async fetchOrders(params = {}) {
      this.loading = true
      this.error = null

      try {
        const response = await orderAPI.getOrders(params)
        if (response.success) {
          this.orders = response.data
          this.showSuccess('Orders loaded successfully')
        } else {
          this.showError(response.message || 'Failed to load orders')
        }
      } catch (error) {
        this.showError(error.message || 'Failed to load orders')
      } finally {
        this.loading = false
      }
    },

    // Create new order
    async createOrder(orderData) {
      this.loading = true
      this.error = null

      try {
        const response = await orderAPI.createOrder(orderData)
        if (response.success) {
          this.orders.unshift(response.data) // Add to beginning of array
          this.showSuccess('Order created successfully!')
          return response.data
        } else {
          this.showError(response.message || 'Failed to create order')
          throw response
        }
      } catch (error) {
        this.showError(error.message || 'Failed to create order')
        throw error
      } finally {
        this.loading = false
      }
    },

    // Update order status
    async updateOrderStatus(orderId, newStatus) {
      this.loading = true
      this.error = null

      try {
        const response = await orderAPI.updateOrderStatus(orderId, newStatus)
        if (response.success) {
          // Update order in local state
          const orderIndex = this.orders.findIndex(order => order.id === orderId)
          if (orderIndex !== -1) {
            this.orders[orderIndex] = response.data
          }
          this.showSuccess(`Order status updated to ${newStatus}!`)
          return response.data
        } else {
          this.showError(response.message || 'Failed to update order status')
          throw response
        }
      } catch (error) {
        this.showError(error.message || 'Failed to update order status')
        throw error
      } finally {
        this.loading = false
      }
    },

    // Utility methods
    showSuccess(message) {
      this.success = message
      setTimeout(() => {
        this.success = null
      }, 3000)
    },

    showError(message) {
      this.error = message
      setTimeout(() => {
        this.error = null
      }, 5000)
    },

    clearMessages() {
      this.error = null
      this.success = null
    },

    // Filter orders by status
    getOrdersByStatus(status) {
      return this.orders.filter(order => order.status === status)
    }
  }
})
