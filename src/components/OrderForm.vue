<template>
  <form @submit.prevent="submitOrder" class="bg-white shadow rounded-lg p-6 space-y-4">
    <h2 class="text-lg font-semibold text-gray-700 mb-2">Create New Order</h2>
    <div>
      <label class="block text-sm text-gray-500 mb-1">Customer Name</label>
      <input v-model.trim="form.customer_name"
        class="w-full px-3 py-2 border rounded focus:ring-2"
        placeholder="e.g. Jane Smith" />
      <span v-if="errors.customer_name" class="text-red-500 text-xs">{{ errors.customer_name }}</span>
    </div>
    <div>
      <label class="block text-sm text-gray-500 mb-1">Item Name</label>
      <input v-model.trim="form.item_name"
        class="w-full px-3 py-2 border rounded focus:ring-2"
        placeholder="e.g. Diamond Ring" />
      <span v-if="errors.item_name" class="text-red-500 text-xs">{{ errors.item_name }}</span>
    </div>
    <div>
      <label class="block text-sm text-gray-500 mb-1">Price ($)</label>
      <input v-model.number="form.price" type="number" min="0.01" step="0.01"
        class="w-full px-3 py-2 border rounded focus:ring-2"
        placeholder="e.g. 299.99" />
      <span v-if="errors.price" class="text-red-500 text-xs">{{ errors.price }}</span>
    </div>
    <button class="w-full py-2 rounded bg-indigo-600 hover:bg-indigo-700 text-white font-semibold" :disabled="loading">
      {{ loading ? 'Adding…' : 'Add Order' }}
    </button>
  </form>
</template>

<script>
import { orderAPI } from '../services/api'
export default {
  data() {
    return {
      form: { customer_name: '', item_name: '', price: '' },
      errors: {},
      loading: false
    }
  },
  methods: {
    async submitOrder() {
      this.errors = {}
      // Basic client validation
      if (!this.form.customer_name) this.errors.customer_name = "Customer name required"
      if (!this.form.item_name) this.errors.item_name = "Item name required"
      if (!this.form.price || this.form.price <= 0) this.errors.price = "Valid price required"
      if (Object.keys(this.errors).length) return

      this.loading = true
      try {
        await orderAPI.createOrder(this.form)
        this.form = { customer_name: '', item_name: '', price: '' }
        this.$emit('order-created')
      } catch (err) {
        this.errors = err.errors || { general: "Something went wrong." }
      }
      this.loading = false
    }
  }
}
</script>
