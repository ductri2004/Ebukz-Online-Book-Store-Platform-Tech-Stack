// src/views/admin/order/admin-order.vue

<template>
    <h1>Quản lý đơn hàng</h1>
    <div class="my-5">
        <el-table height="500" :data="orders" style="width: 100%" size="large" class="w-full"
            @row-click="handleViewOrder">
            <el-table-column prop="MAHD" label="Mã HĐ" width="100" />
            <el-table-column prop="TENKH" label="Tên khách hàng" />
            <el-table-column prop="TONGTIEN" label="Tổng tiền" width="150" />
            <el-table-column prop="TRANGTHAI" label="Trạng thái" width="150" />
            <el-table-column prop="NGAYTAO" label="Ngày tạo" width="180" />
            <el-table-column label="Thao tác" width="100" fixed="right">
                <template #default>
                    <el-button link type="primary" size="small">Xem chi tiết</el-button>
                </template>
            </el-table-column>
        </el-table>

        <el-pagination style="margin-top: 20px; text-align: right;" background layout="prev, pager, next, sizes, total"
            :current-page="currentPage" :page-sizes="[5, 10, 20, 50]" :page-size="perPage" :total="total"
            @size-change="handleSizeChange" @current-change="handleCurrentChange" />
    </div>

    <el-drawer :title="`Chi tiết đơn hàng: ${currentOrder.MAHD}`" direction="rtl" v-model="drawerVisible" width="40%">
        <div v-if="currentOrder.MAHD">
            <h3>Thông tin chung</h3>
            <p><strong>Mã HĐ:</strong> {{ currentOrder.MAHD }}</p>
            <p><strong>Tên khách hàng:</strong> {{ currentOrder.TENKH }}</p>
            <p><strong>Tổng tiền:</strong> {{ currentOrder.TONGTIEN }}</p>
            <p><strong>Trạng thái:</strong> {{ currentOrder.TRANGTHAI }}</p>
            <p><strong>Địa chỉ giao hàng:</strong> {{ currentOrder.DIACHI }}</p>
            <p><strong>Ghi chú:</strong> {{ currentOrder.GHICHU }}</p>

            <el-divider />

            <h3>Chi tiết sản phẩm</h3>
            <el-table :data="currentOrder.CHITIETHOADON" style="width: 100%">
                <el-table-column prop="TENSACH" label="Tên sách" />
                <el-table-column prop="SOLUONG" label="Số lượng" width="100" />
                <el-table-column prop="GIABAN" label="Giá bán" width="100" />
            </el-table>
        </div>
        <div v-else>
            Đang tải dữ liệu...
        </div>
    </el-drawer>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { listOrders, getOrderDetail } from '@/api/order'; // Import API vừa tạo

// Dữ liệu bảng
const orders = ref([]);
const drawerVisible = ref(false);
const currentOrder = ref({});

// Phân trang
const currentPage = ref(1);
const perPage = ref(10);
const total = ref(0);

// --------- Methods -----------
const getList = () => {
    // Gọi API lấy danh sách đơn hàng
    listOrders({ per_page: perPage.value, page: currentPage.value }).then(res => {
        // Giả định API trả về định dạng { data: [], total: ..., current_page: ... }
        orders.value = res.data;
        total.value = res.total;
        currentPage.value = res.current_page;
    }).catch(error => {
        console.error("Lỗi khi tải danh sách đơn hàng:", error);
    });
}

// Xử lý khi click vào 1 dòng (xem chi tiết)
const handleViewOrder = (row) => {
    currentOrder.value = {}; // Reset dữ liệu chi tiết
    drawerVisible.value = true;
    
    // Gọi API lấy chi tiết đơn hàng
    getOrderDetail(row.MAHD).then(res => {
        // Giả định API trả về object chi tiết đơn hàng
        currentOrder.value = res;
    }).catch(error => {
        console.error("Lỗi khi tải chi tiết đơn hàng:", error);
        currentOrder.value = { MAHD: row.MAHD, error: "Không thể tải chi tiết." };
    });
}

// Khi chuyển trang
const handleCurrentChange = (newPage) => {
    currentPage.value = newPage;
    getList();
};

// Khi thay đổi số bản ghi mỗi trang
const handleSizeChange = (newSize) => {
    perPage.value = newSize;
    currentPage.value = 1;
    getList();
};

onMounted(() => {
    getList();
});
</script>

<style scoped>
/* Có thể thêm style tùy chỉnh nếu cần */
</style>
<template>
    <section class="space-y-4">
        <h1 class="text-2xl font-semibold">Quản lý đơn hàng</h1>
        <el-empty description="Tính năng đang được phát triển" />
    </section>
</template>
<script setup>

</script>

