// src/views/admin/order/admin-order.vue

<template>
    <div>
        <h1>Quản lý đơn hàng</h1>

        <div class="my-4 flex gap-4 items-center">
            <el-select v-model="filterForm.trang_thai" placeholder="Lọc trạng thái" clearable @change="getList" style="width: 150px;">
                <el-option label="Tất cả trạng thái" value="all"></el-option>
                <el-option v-for="(label, value) in statusMapReverse" :key="value" :label="label" :value="value"></el-option>
            </el-select>

            <el-date-picker
                v-model="dateRange"
                type="daterange"
                range-separator="Đến"
                start-placeholder="Ngày bắt đầu"
                end-placeholder="Ngày kết thúc"
                value-format="YYYY-MM-DD"
                @change="handleDateChange"
                style="width: 300px;"
            />
            <el-button type="primary" @click="getList">Lọc</el-button>
        </div>

        <div class="my-5">
            <el-table height="500" :data="orders" style="width: 100%" size="large" class="w-full"
                @row-click="handleViewOrder">
                <el-table-column prop="MAHD" label="Mã HĐ" width="100" />
                <el-table-column prop="TENKH" label="Tên khách hàng" />
                <el-table-column prop="TONGTIEN" label="Tổng tiền" width="150" />
                
                <el-table-column label="Trạng thái" width="150">
                    <template #default="{ row }">
                        <el-select 
                            :model-value="row.TRANGTHAI_EN" 
                            placeholder="Chọn trạng thái" 
                            size="small"
                            @change="(newStatus) => handleStatusUpdate(row, newStatus)"
                            @click.stop
                            :teleported="true"  >
                            <el-option v-for="(label, value) in statusMapReverse" :key="value" :label="label" :value="value"></el-option>
                        </el-select>
                    </template>
                </el-table-column>
                
                <el-table-column prop="NGAYTAO" label="Ngày tạo" width="180" />
                <el-table-column label="Chi tiết" width="100" fixed="right">
                    <template #default>
                        <el-button link type="primary" size="small">Xem</el-button>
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
                <p><strong>Giảm giá:</strong> {{ currentOrder.GIAMGIA || 0 }}</p>
                <p><strong>Trạng thái:</strong> {{ currentOrder.TRANGTHAI }}</p>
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
            <template #footer>
                <span class="dialog-footer">
                    <el-button @click="drawerVisible = false">Đóng</el-button>
                    <el-button @click="handleDownloadPdf(currentOrder.MAHD)">In</el-button>
                </span>
            </template>
        </el-drawer>
    </div>
</template>

<script setup>
import { onMounted, ref, reactive } from 'vue';
// NOTE: Bổ sung updateOrderStatus
import { listOrders, getOrderDetail, updateOrderStatus, downloadPdf } from '@/api/order'; 
import { ElMessage } from 'element-plus';

// Dữ liệu bảng
const orders = ref([]);
const drawerVisible = ref(false);
const currentOrder = ref({});

// NOTE: BỔ SUNG DỮ LIỆU LỌC
const filterForm = reactive({
    trang_thai: 'all',
    ngay_bat_dau: null,
    ngay_ket_thuc: null,
});
const dateRange = ref(null);

// NOTE: BỔ SUNG MAP TRẠNG THÁI (Tiếng Anh -> Tiếng Việt)
const statusMapReverse = {
    'pending': 'Chờ xử lý',
    'processing': 'Đang xử lý',
    'shipped': 'Đang giao hàng',
    'completed': 'Đã hoàn thành',
    'cancelled': 'Đã hủy',
};

// Phân trang
const currentPage = ref(1);
const perPage = ref(10);
const total = ref(0);

// --------- Methods -----------
const getList = () => {
    // NOTE: Thêm tham số lọc vào lời gọi API
    let params = { 
        per_page: perPage.value, 
        page: currentPage.value,
        trang_thai: filterForm.trang_thai,
        ngay_bat_dau: filterForm.ngay_bat_dau,
        ngay_ket_thuc: filterForm.ngay_ket_thuc,
    };

    listOrders(params).then(res => {
        // NOTE: Thêm trường TRANGTHAI_EN vào dữ liệu để Select box giữ trạng thái gốc (tiếng Anh)
        orders.value = res.data.map(order => ({
            ...order,
            TRANGTHAI_EN: Object.keys(statusMapReverse).find(key => statusMapReverse[key] === order.TRANGTHAI) || order.TRANGTHAI 
        }));
        total.value = res.total;
        currentPage.value = res.current_page;
    }).catch(error => {
        console.error("Lỗi khi tải danh sách đơn hàng:", error);
    });
}

// NOTE: BỔ SUNG Xử lý LỌC NGÀY
const handleDateChange = (val) => {
    if (val) {
        filterForm.ngay_bat_dau = val[0];
        filterForm.ngay_ket_thuc = val[1];
    } else {
        filterForm.ngay_bat_dau = null;
        filterForm.ngay_ket_thuc = null;
    }
    // Không cần gọi getList ở đây vì đã có nút Lọc, nhưng để tiện dụng, có thể gọi luôn:
    // getList();
};

// NOTE: BỔ SUNG Xử lý SỬA TRẠNG THÁI
const handleStatusUpdate = (row, newStatus) => {
    // Chỉ cập nhật nếu trạng thái thay đổi
    if (newStatus === row.TRANGTHAI_EN) return; 

    // Sử dụng @click.stop trên <el-select> để ngăn chặn @row-click
    
    updateOrderStatus(row.MAHD, { trang_thai: newStatus })
    .then(() => {
        ElMessage.success(`Cập nhật trạng thái đơn hàng ${row.MAHD} thành công!`);
        // Tải lại danh sách để cập nhật dữ liệu và hiển thị trạng thái mới
        getList(); 
    })
    .catch(error => {
        ElMessage.error('Lỗi khi cập nhật trạng thái.');
        console.error("Lỗi cập nhật trạng thái:", error);
        // Tải lại để khôi phục trạng thái cũ trên UI nếu cập nhật thất bại
        getList();
    });
};


// Xử lý khi click vào 1 dòng (xem chi tiết)
const handleViewOrder = (row) => {
    currentOrder.value = {}; // Reset dữ liệu chi tiết
    drawerVisible.value = true;
    
    // Gọi API lấy chi tiết đơn hàng
    getOrderDetail(row.MAHD).then(res => {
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

const handleDownloadPdf = (id) => {
    downloadPdf(id)
    .then((res) => {
        const file = new Blob([res], { type: 'application/pdf' });
        const fileURL = URL.createObjectURL(file);

        const iframe = document.createElement('iframe');
        iframe.style.display = 'none';
        iframe.src = fileURL;
        document.body.appendChild(iframe);

        iframe.onload = () => {
            iframe.contentWindow.focus();
            iframe.contentWindow.print(); // Mở Ctrl+P
        };
    })
    .catch((error) => {
        console.error("Lỗi khi tải PDF:", error);
        ElMessage.error('Lỗi khi tải PDF.');
    });
}

onMounted(() => {
    getList();
});
</script>

<style scoped>
/* Có thể thêm style tùy chỉnh nếu cần */
</style>