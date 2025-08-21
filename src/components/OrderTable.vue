<template>
  <div class="bg-white shadow rounded-lg p-6">
    <h2 class="text-lg font-semibold mb-4 text-gray-700">Orders</h2>
    <!-- Loading State -->
    <div v-if="loading" class="text-center py-8">
      <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      <p class="mt-2 text-gray-500">Loading orders...</p>
    </div>

    <!-- Pagination Info and Page Size Selector -->
    <div v-else-if="orders.length" class="flex justify-between items-center mb-4">
      <div class="text-sm text-gray-500">
        Showing {{ startRecord }} to {{ endRecord }} of {{ pagination.total }} orders
      </div>
      <div>
        <label class="text-sm text-gray-500 mr-2">Per page:</label>
        <select
          :value="pageSize"
          @change="e => emitChangePageSize(e.target.value)"
          class="border rounded px-2 py-1 text-sm"
        >
          <option value="10">10</option>
          <option value="20">20</option>
          <option value="50">50</option>
        </select>
      </div>
    </div>

    <!-- Orders Table -->
    <table v-if="orders.length && !loading" class="w-full text-left border-collapse">
      <thead>
        <tr class="text-sm text-gray-600 border-b">
          <th class="py-2 px-3">Customer</th>
          <th class="py-2 px-3">Item</th>
          <th class="py-2 px-3">Price</th>
          <th class="py-2 px-3">Status</th>
          <th class="py-2 px-3">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="order in orders" :key="order.id" class="border-b hover:bg-gray-50">
          <td class="py-2 px-3">{{ order.customer_name }}</td>
          <td class="py-2 px-3">{{ order.item_name }}</td>
          <td class="py-2 px-3">${{ Number(order.price).toFixed(2) }}</td>
          <td class="py-2 px-3">
            <span
              :class="{
                'text-yellow-600': order.status==='pending',
                'text-green-700': order.status==='paid',
                'text-red-600': order.status==='cancelled'
              }"
              class="capitalize font-bold"
            >{{ order.status }}</span>
          </td>
          <td class="py-2 px-3">
            <select
              v-if="order.status==='pending'"
              v-model="statusUpdate[order.id]"
              @change="() => updateStatus(order.id)"
              class="text-sm border rounded px-2 py-1"
            >
              <option value="" disabled>Update Status</option>
              <option value="paid">Paid</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <span v-else class="text-gray-400">–</span>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- No Orders State -->
    <div v-else-if="!loading" class="text-gray-400 text-center py-6">
      No orders found.
    </div>

    <!-- Pagination Navigation -->
    <div v-if="pagination.total_pages > 1 && !loading" class="flex justify-between items-center mt-6">
      <!-- Page Info -->
      <div class="text-sm text-gray-500">
        Page {{ pagination.current_page }} of {{ pagination.total_pages }}
      </div>
      <!-- Navigation Buttons -->
      <div class="flex items-center space-x-2">
        <button
          @click="emitChangePage(1)"
          :disabled="pagination.current_page === 1"
          class="px-3 py-1 text-sm border rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >First</button>
        <button
          @click="emitChangePage(pagination.current_page - 1)"
          :disabled="pagination.current_page === 1"
          class="px-3 py-1 text-sm border rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >Previous</button>
        <!-- Page Numbers -->
        <template v-for="page in visiblePages" :key="page">
          <button
            v-if="page !== '...'"
            @click="emitChangePage(page)"
            :class="[
              'px-3 py-1 text-sm border rounded',
              pagination.current_page === page
                ? 'bg-blue-500 text-white border-blue-500'
                : 'hover:bg-gray-50'
            ]"
          >{{ page }}</button>
          <span v-else class="px-2 py-1 text-sm text-gray-500">...</span>
        </template>
        <button
          @click="emitChangePage(pagination.current_page + 1)"
          :disabled="pagination.current_page === pagination.total_pages"
          class="px-3 py-1 text-sm border rounded hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
        >Next</button>
        <button
          @click="emitChangePage(pagination.total_pages)"
          :disabled="pagination.current_page === pagination.total_pages"
          class="px-3 py-1 text-sm border rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >Last</button>
      </div>
    </div>
  </div>
</template>

<script>
import { orderAPI } from '../services/api'

export default {
  name: "OrderTable",
  props: {
    orders: { type: Array, required: true },
    pagination: { type: Object, required: true },
    loading: { type: Boolean, default: false },
    pageSize: { type: Number, default: 10 },
    currentPage: { type: Number, default: 1 }
  },
  data() {
    return {
      statusUpdate: {},
      maxVisibleButtons: 5
    }
  },
  computed: {
    startRecord() {
      return (this.pagination.current_page - 1) * this.pagination.per_page + 1
    },
    endRecord() {
      return Math.min(this.pagination.current_page * this.pagination.per_page, this.pagination.total)
    },
    visiblePages() {
      const pages = []
      const current = this.pagination.current_page
      const total = this.pagination.total_pages
      const half = Math.floor(this.maxVisibleButtons / 2)

      let start = Math.max(1, current - half)
      let end = Math.min(total, start + this.maxVisibleButtons - 1)

      if (end - start < this.maxVisibleButtons - 1) {
        start = Math.max(1, end - this.maxVisibleButtons + 1)
      }

      if (start > 1) {
        pages.push(1)
        if (start > 2) pages.push('...')
      }

      for (let i = start; i <= end; i++) {
        pages.push(i)
      }

      if (end < total) {
        if (end < total - 1) pages.push('...')
        pages.push(total)
      }

      return pages
    }
  },
  watch: {
    orders: {
      handler() {
        this.initializeStatusUpdate()
      },
      immediate: true
    }
  },
  methods: {
    initializeStatusUpdate() {
      const map = {}
      this.orders.forEach(order => {
        if (order.status === "pending") {
          map[order.id] = ""
        }
      })
      this.statusUpdate = map
    },
    async updateStatus(id) {
      if (!this.statusUpdate[id]) return
      try {
        const response = await orderAPI.updateOrderStatus(id, this.statusUpdate[id])
        if (response.success) {
          this.statusUpdate[id] = ""
          this.$emit('order-updated')
        }
      } catch (error) {
        // Optionally show error
      }
    },
    emitChangePage(page) {
      this.$emit("change-page", page)
    },
    emitChangePageSize(size) {
      this.$emit("change-page-size", size)
    }
  }
}
</script>
