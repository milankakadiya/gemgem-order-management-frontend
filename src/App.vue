<template>
  <div class="min-h-screen bg-gray-100 flex flex-col">
    <header class="bg-white shadow p-4 text-center text-2xl font-bold text-indigo-800 tracking-wide">
      GEMGEM Order Management
    </header>
    <main class="flex-1 flex items-center justify-center">
      <div class="w-full max-w-2xl space-y-8 py-8">
        <!-- Pass handler to get new order from form -->
        <OrderForm @order-created="handleOrderCreated" />
        <OrderTable
          :orders="orders"
          :pagination="pagination"
          :loading="loading"
          :page-size="pageSize"
          :current-page="currentPage"
          @order-updated="fetchOrders"
          @change-page="handleChangePage"
          @change-page-size="handleChangePageSize"
        />
      </div>
    </main>
    <footer class="text-center py-4 text-gray-400 text-sm">
      &copy; 2025 GEMGEM
    </footer>
  </div>
</template>

<script>
import OrderForm from './components/OrderForm.vue'
import OrderTable from './components/OrderTable.vue'
import { orderAPI } from './services/api.js'

export default {
  components: { OrderForm, OrderTable },
  data() {
    return {
      orders: [],
      pagination: {
        current_page: 1,
        total_pages: 1,
        per_page: 10,
        total: 0
      },
      pageSize: 10,
      currentPage: 1,
      loading: false,
    }
  },
  methods: {
    async fetchOrders() {
      this.loading = true;
      try {
        const res = await orderAPI.getOrders({
          page: this.currentPage,
          per_page: this.pageSize
        });
        this.orders = res.data || []
        this.pagination = res.pagination || {
          current_page: 1,
          total_pages: 1,
          per_page: this.pageSize,
          total: 0
        }
      } catch (e) {
        this.orders = []
        this.pagination = { current_page: 1, total_pages: 1, per_page: this.pageSize, total: 0 }
      } finally {
        this.loading = false;
      }
    },
    async handleOrderCreated(newOrder) {
      // For paginated table, refresh data
      await this.fetchOrders();
    },
    async handleChangePage(page) {
      this.currentPage = page;
      await this.fetchOrders();
    },
    async handleChangePageSize(size) {
      this.pageSize = Number(size);
      this.currentPage = 1;
      await this.fetchOrders();
    }
  },
  created() {
    this.fetchOrders();
  }
}
</script>
