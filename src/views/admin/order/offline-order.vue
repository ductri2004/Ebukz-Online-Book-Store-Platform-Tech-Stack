<template>
    <section class="offline-order-page space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
                <h1 class="text-2xl font-semibold text-gray-800">Tạo đơn hàng offline</h1>
                <p class="text-sm text-gray-500">Chọn sách, nhập thông tin khách hàng và xác nhận tạo đơn</p>
            </div>
            <el-button type="primary" size="large" :disabled="!canSubmit" :loading="submitLoading"
                @click="handleSubmit">
                <i class="fa-solid fa-circle-check mr-2"></i> Tạo đơn hàng
            </el-button>
        </div>

        <el-row :gutter="20" class="items-start">
            <el-col :xs="24" :lg="14">
                <el-card shadow="hover" :body-style="{ padding: '0' }" class="h-full">
                    <template #header>
                        <div class="flex flex-wrap items-center justify-between gap-3">
                            <span class="font-semibold">Danh sách sách</span>
                            <el-input v-model="searchKeyword" placeholder="Tìm theo tên hoặc mã sách" clearable
                                :prefix-icon="Search" style="max-width: 260px" />
                        </div>
                    </template>
                    <el-table :data="filteredBooks" v-loading="booksLoading" size="small" height="430" border stripe
                        highlight-current-row class="book-table">
                        <el-table-column prop="MASACH" label="Mã" width="80" align="center" />
                        <el-table-column prop="TENSACH" label="Tên sách" min-width="220" show-overflow-tooltip />
                        <el-table-column prop="GIATIEN" label="Giá" width="130" align="center">
                            <template #default="{ row }">
                                <el-tag type="info" effect="plain">{{ formatCurrency(row.GIATIEN) }}</el-tag>
                            </template>
                        </el-table-column>
                        <el-table-column prop="SOLUONG" label="Tồn kho" width="110" align="center">
                            <template #default="{ row }">
                                <el-tag :type="row.SOLUONG > 10 ? 'success' : row.SOLUONG > 0 ? 'warning' : 'danger'"
                                    effect="dark">
                                    {{ row.SOLUONG }}
                                </el-tag>
                            </template>
                        </el-table-column>
                        <el-table-column label="" width="130" fixed="right" align="center">
                            <template #default="{ row }">
                                <el-button size="small" type="success" plain @click="addItem(row)"
                                    :disabled="row.SOLUONG <= 0">
                                    <i class="fa-solid fa-plus mr-1" /> Thêm vào đơn
                                </el-button>
                            </template>
                        </el-table-column>
                    </el-table>
                    <div class="px-4 py-3 border-t border-gray-100 flex justify-between items-center">
                        <span class="text-sm text-gray-500">Tổng cộng: {{ total }} sách</span>
                        <el-pagination background layout="prev, pager, next, sizes" :current-page="currentPage"
                            :page-sizes="[5, 10, 20, 50]" :page-size="perPage" :total="total"
                            @size-change="handleSizeChange" @current-change="handleCurrentChange" />
                    </div>
                </el-card>
            </el-col>

            <el-col :xs="24" :lg="10">
                <div class="space-y-4">
                    <el-card shadow="hover">
                        <template #header>
                            <span class="font-semibold">Thông tin khách hàng</span>
                        </template>
                        <el-form ref="formRef" :model="form" :rules="formRules" label-position="top" class="space-y-3">
                            <el-form-item label="Email khách hàng" prop="email">
                                <el-input v-model="form.email" placeholder="Nhập email (nếu khách đã có tài khoản)"
                                    clearable />
                            </el-form-item>
                            <el-form-item label="Mã khuyến mãi">
                                <el-input v-model="form.ma_code" placeholder="Nhập mã giảm giá (nếu có)" clearable />
                            </el-form-item>
                            <el-form-item label="Hình thức thanh toán" prop="hinhthuc_thanhtoan">
                                <el-select v-model="form.hinhthuc_thanhtoan" placeholder="Chọn hình thức">
                                    <el-option v-for="method in paymentMethods" :key="method" :label="method"
                                        :value="method" />
                                </el-select>
                            </el-form-item>
                        </el-form>
                    </el-card>

                    <el-card shadow="hover" :body-style="{ padding: orderItems.length ? '0' : '24px' }">
                        <template #header>
                            <div class="flex items-center justify-between">
                                <span class="font-semibold">Sản phẩm trong đơn</span>
                                <el-tag v-if="orderItems.length" type="primary" effect="dark">
                                    {{ totalItems }} sản phẩm
                                </el-tag>
                            </div>
                        </template>
                        <div v-if="!orderItems.length" class="text-center text-gray-500">
                            Chưa có sản phẩm nào. Hãy chọn từ danh sách bên trái.
                        </div>
                        <template v-else>
                            <el-table :data="orderItems" size="small" height="260" border stripe
                                highlight-current-row class="order-table" row-key="masach">
                                <el-table-column prop="masach" label="Mã" width="80" align="center" />
                                <el-table-column prop="tensach" label="Tên sách" min-width="180" show-overflow-tooltip />
                                <el-table-column label="Giá" width="120" align="center">
                                    <template #default="{ row }">
                                        {{ formatCurrency(row.gia) }}
                                    </template>
                                </el-table-column>
                                <el-table-column label="Số lượng" width="160" align="center">
                                    <template #default="{ row }">
                                        <el-input-number v-model="row.soluong" :min="1" :max="row.tonkho"
                                            size="small" @change="() => handleQuantityChange(row)" />
                                    </template>
                                </el-table-column>
                                <el-table-column label="Thành tiền" width="140" align="center">
                                    <template #default="{ row }">
                                        {{ formatCurrency(row.gia * row.soluong) }}
                                    </template>
                                </el-table-column>
                                <el-table-column label="" width="90" fixed="right" align="center">
                                    <template #default="{ row }">
                                        <el-button type="danger" link @click="removeItem(row.masach)">
                                            <i class="fa-solid fa-trash-can mr-1" /> Xóa
                                        </el-button>
                                    </template>
                                </el-table-column>
                            </el-table>
                            <div class="order-summary px-5 py-4">
                                <div class="flex items-center justify-between">
                                    <span class="text-sm text-gray-500">Tạm tính</span>
                                    <span class="text-base font-medium">{{ formatCurrency(orderTotal) }}</span>
                                </div>
                            </div>
                        </template>
                    </el-card>
                </div>
            </el-col>
        </el-row>
    </section>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { Search } from '@element-plus/icons-vue'
import { listBook } from '@/api/book'
import { createOfflineOrder } from '@/api/order'

const books = ref([])
const booksLoading = ref(false)
const currentPage = ref(1)
const perPage = ref(10)
const total = ref(0)
const searchKeyword = ref('')

const paymentMethods = ['Tiền mặt', 'Chuyển khoản']

const formRef = ref(null)
const form = ref({
    email: '',
    ma_code: '',
    hinhthuc_thanhtoan: paymentMethods[0]
})

const formRules = {
    email: [
        { type: 'email', message: 'Email không hợp lệ', trigger: 'blur' }
    ],
    hinhthuc_thanhtoan: [
        { required: true, message: 'Vui lòng chọn hình thức thanh toán', trigger: 'change' }
    ]
}

const orderItems = ref([])
const submitLoading = ref(false)

const filteredBooks = computed(() => {
    const keyword = searchKeyword.value.trim().toLowerCase()
    if (!keyword) return books.value
    return books.value.filter((book) => {
        const code = String(book.MASACH || '').toLowerCase()
        const name = String(book.TENSACH || '').toLowerCase()
        return code.includes(keyword) || name.includes(keyword)
    })
})

const orderTotal = computed(() =>
    orderItems.value.reduce((sum, item) => sum + item.gia * item.soluong, 0)
)

const totalItems = computed(() =>
    orderItems.value.reduce((sum, item) => sum + item.soluong, 0)
)

const canSubmit = computed(() => orderItems.value.length > 0 && !submitLoading.value)

const formatCurrency = (value) => {
    if (typeof value !== 'number') return value
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value)
}

const fetchBooks = () => {
    booksLoading.value = true
    listBook({ per_page: perPage.value, page: currentPage.value })
        .then((res) => {
            books.value = res.data || []
            total.value = res.total || 0
            currentPage.value = res.current_page || 1
        })
        .finally(() => {
            booksLoading.value = false
        })
}

const handleCurrentChange = (page) => {
    currentPage.value = page
    fetchBooks()
}

const handleSizeChange = (size) => {
    perPage.value = size
    currentPage.value = 1
    fetchBooks()
}

const addItem = (book) => {
    if (book.SOLUONG <= 0) {
        ElMessage.warning('Sách đã hết hàng')
        return
    }
    const existing = orderItems.value.find((item) => item.masach === book.MASACH)
    if (existing) {
        if (existing.soluong >= book.SOLUONG) {
            ElMessage.warning('Vượt quá số lượng tồn kho')
            return
        }
        existing.soluong += 1
    } else {
        orderItems.value.push({
            masach: book.MASACH,
            tensach: book.TENSACH,
            gia: book.GIATIEN,
            soluong: 1,
            tonkho: book.SOLUONG
        })
    }
}

const handleQuantityChange = (row) => {
    if (row.soluong > row.tonkho) {
        row.soluong = row.tonkho
        ElMessage.warning('Vượt quá số lượng tồn kho')
    }
    if (row.soluong < 1) {
        row.soluong = 1
    }
}

const removeItem = (masach) => {
    orderItems.value = orderItems.value.filter((item) => item.masach !== masach)
}

const resetForm = () => {
    formRef.value?.resetFields()
    form.value.ma_code = ''
    form.value.hinhthuc_thanhtoan = paymentMethods[0]
    orderItems.value = []
}

const handleSubmit = () => {
    if (!orderItems.value.length) {
        ElMessage.warning('Vui lòng chọn ít nhất một sản phẩm')
        return
    }

    formRef.value?.validate((valid) => {
        if (!valid) return

        submitLoading.value = true

        const payload = {
            items: orderItems.value.map((item) => ({
                masach: item.masach,
                gia: item.gia,
                soluong: item.soluong
            })),
            hinhthuc_thanhtoan: form.value.hinhthuc_thanhtoan
        }

        if (form.value.email?.trim()) {
            payload.email = form.value.email.trim()
        }

        if (form.value.ma_code?.trim()) {
            payload.ma_code = form.value.ma_code.trim()
        }

        createOfflineOrder(payload)
            .then(() => {
                ElMessage.success('Tạo đơn hàng thành công')
                resetForm()
                fetchBooks()
            })
            .finally(() => {
                submitLoading.value = false
            })
    })
}

onMounted(() => {
    fetchBooks()
})
</script>

<style scoped>
.offline-order-page {
    background-color: #f5f7fb;
    padding-bottom: 24px;
}

.offline-order-page :deep(.el-card__header) {
    background-color: #fafbff;
    font-weight: 600;
    color: #374151;
}

.book-table :deep(.el-table__row:hover td),
.order-table :deep(.el-table__row:hover td) {
    background-color: #f0f6ff !important;
}

.order-summary {
    background: linear-gradient(90deg, rgba(79, 70, 229, 0.05), rgba(59, 130, 246, 0.08));
    border-top: 1px solid #eef2ff;
}
</style>
