<template>
  <el-tabs v-model="activeStatus" @tab-click="handleTabClick" class="max-w-5xl mx-auto">
    <el-tab-pane label="Tất cả" name="all">
       <template #label>
        <el-badge :value="qtyAll" :offset="[10, 2]" type="info">
          <span class="text-gray-600">Tất cả</span>
        </el-badge>
      </template>
    </el-tab-pane>
    <el-tab-pane label="Đang xử lý"  name="processing">
      <template #label>
        <el-badge :value="qtyProcessing" :offset="[10, 2]" type="info">
          <span class="text-blue-600">Đang xử lý</span>
        </el-badge>
      </template>
    </el-tab-pane>
    <el-tab-pane label="Đã yêu cầu hủy"  name="cancel_requested">
      <template #label>
        <el-badge :value="qtyCanceledRequested" :offset="[10, 2]" type="info">
          <span class="text-yellow-600">Đã yêu cầu hủy</span>
        </el-badge>
      </template>
    </el-tab-pane>
    <el-tab-pane label="Đã hoàn thành" name="completed">
      <template #label>
        <el-badge :value="qtyCompleted" :offset="[10, 2]" type="info">
          <span class="text-green-600">Đã hoàn thành</span>
        </el-badge>
      </template>
    </el-tab-pane>
    <el-tab-pane label="Đã hủy" name="canceled">
      <template #label>
        <el-badge :value="qtyCanceled" :offset="[10, 2]" type="info">
          <span class="text-red-600">Đã hủy</span>
        </el-badge>
      </template>
    </el-tab-pane>
  </el-tabs>
  
  <div class="max-w-5xl mx-auto pb-5">
    <el-input v-model="searchQuery" size="large" clearable placeholder="Tìm kiếm đơn hàng theo tên sản phẩm" @keyup.enter="() => getList(false)">
      <template #append>
        <el-button @click="getList">
          <i class="fa-solid fa-magnifying-glass"></i>
        </el-button>
      </template>
    </el-input>
  </div>

  <div v-infinite-scroll="loadMore" :infinite-scroll-disabled="loading || noMoreData" infinite-scroll-distance="50"
    class="max-w-5xl mx-auto pb-5 space-y-6">
    <div v-for="item in orderList" :key="item.MADONHANG"
      class="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <!-- Header -->
      <div class="flex justify-between items-center px-5 py-3 bg-gray-50 border-b">
        <div class="font-semibold text-gray-700">
          Đơn hàng #{{ item.MADONHANG }}
        </div>
        <el-tag size="large" :round="false" :type="item.TRANGTHAI == 'processing' ? 'primary'
          : item.TRANGTHAI == 'canceled' ? 'danger' : item.TRANGTHAI == 'completed' ? 'success' : item.TRANGTHAI == 'cancel_requested' ? 'warning' : '' ">
          <span>
            {{ item.TRANGTHAI == 'processing' ? 'Đang xử lý' : item.TRANGTHAI == 'canceled' ? 'Đã hủy' : item.TRANGTHAI == 'completed' ? 'Đã hoàn thành' : item.TRANGTHAI == 'cancel_requested' ? 'Đã yêu cầu hủy' : '' }}
          </span>
        </el-tag>
      </div>

      <!-- Danh sách sản phẩm -->
      <div class="overflow-y-scroll max-h-[450px]">
        <router-link :to="`/home/book/${product.MASACH}`" v-for="product in item.chi_tiet_don_hang" :key="product.MASACH"
          class="flex items-center justify-between p-5 border-t border-gray-200">
          <div class="flex items-center gap-4">
            <img :src="product.sach.URLSACH" alt="Ảnh sản phẩm" class="w-20 h-20 rounded-lg object-cover border" />
            <div>
              <p class="font-medium text-gray-800 max-w-[80%]">{{ product.sach.TENSACH }}</p>
              <p class="text-sm text-gray-500">Số lượng: {{ product.SOLUONG }}</p>
            </div>
          </div>
          <div class="text-right">
            <p class="font-semibold text-gray-800 whitespace-nowrap">
              {{ $filters.money(product.SOLUONG * product.GIABAN) }}
            </p>
          </div>
        </router-link>
      </div>

      <!-- Tổng tiền -->
      <div class="flex justify-between items-center gap-2 px-5 py-4 bg-gray-50 border-t">
        <div  >
          <el-button v-if="item.TRANGTHAI == 'processing'"  type="danger"@click="handleCancelRequest(item.MADONHANG)">Yêu cầu hủy đơn</el-button>
        </div>
        <div>
          <div class="flex">
            <span class="text-gray-600 w-24 block">Giảm giá:</span>
            <span class="text-xl font-bold ml-1">
              {{ $filters.money(item.GIAMGIA) }}
            </span>
          </div>
          <div class="flex">
            <span class="text-gray-600  w-24 block">Thành tiền:</span>
            <span class="text-xl font-bold text-red-600 ml-1">
              {{ $filters.money(item.TONGTIEN) }}
            </span>
          </div>
        </div>
      </div>
    </div>
    <!-- Loading spinner -->
    <div v-if="loading && !noMoreData" class="flex justify-center py-6">
      <!-- spinner -->
      <div role="status">
        <svg aria-hidden="true" class="w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600"
          viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
            fill="currentColor" />
          <path
            d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
            fill="currentFill" />
        </svg>
        <span class="sr-only">Loading...</span>
      </div>
    </div>

    <div v-if="noMoreData" class="text-center text-gray-500 py-4">
      Đã hết lịch sử đơn hàng.
    </div>
  </div>
</template>


<script setup>
import { ref, onMounted, computed } from 'vue'
import { getOrder, requestCancelOrder } from '@/api/order'
import { ElMessage, ElMessageBox } from 'element-plus';

const activeStatus = ref('all')
const currentPage = ref(1);
const perPage = ref(3);
const total = ref(0);
const orderList = ref([])
const loading = ref(false);
const totalPages = computed(() => Math.ceil(total.value / perPage.value))
const noMoreData = computed(() => currentPage.value >= totalPages.value)
const qtyProcessing = ref(0);
const qtyCanceled = ref(0);
const qtyCompleted = ref(0);
const qtyCanceledRequested = ref(0);
const qtyAll = ref(0);
const searchQuery = ref('')
onMounted(() => {
  getList()
})

const getList = (isLoadMore = false) => {
  loading.value = true
  if(searchQuery.value){
    if(!isLoadMore){
      orderList.value = []
      currentPage.value = 1
      total.value = 0
    }
  }
  getOrder({ per_page: perPage.value, page: currentPage.value, screen: 'sale' , status: activeStatus.value, search: searchQuery.value }).then(res => {
    if (res.orders.data?.length) {
      orderList.value.push(...res.orders.data)
      total.value = res.orders.total
      currentPage.value = res.orders.current_page
      qtyAll.value = res.status_counts.all ?? 0
      qtyProcessing.value = res.status_counts.processing ?? 0
      qtyCanceled.value = res.status_counts.canceled ?? 0
      qtyCompleted.value = res.status_counts.completed ?? 0
      qtyCanceledRequested.value = res.status_counts.cancel_requested ?? 0
    }
  }).finally(() => {
    loading.value = false
  })
}

const loadMore = async () => {
  if (loading.value || noMoreData.value) return
  currentPage.value++
  console.log(orderList.value);
  
  await getList(true)
}

const handleTabClick = (tab) => {
  activeStatus.value = tab.props.name  
  searchQuery.value = ''
  orderList.value = []  
  currentPage.value = 1
  total.value = 0
  getList()
}

const handleCancelRequest = (id) => {
ElMessageBox.confirm(
    'Bạn có chắc chắn muốn yêu cầu hủy đơn hàng này?',
    'Xác nhận yêu cầu hủy',
    {
      confirmButtonText: 'Xác nhận',
      cancelButtonText: 'Hủy',
      type: 'warning',
    }
  ).then(() => {
      requestCancelOrder(id).then(() => {
      orderList.value = []  
      currentPage.value = 1
      total.value = 0
      ElMessage.success('Yêu cầu hủy đơn hàng thành công.')
      getList()
    })
  })

}
</script>
