<template>
    <section class="report-page space-y-6">
        <el-card shadow="hover">
            <template #header>
                <div class="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h1 class="text-xl font-semibold text-gray-800">Báo cáo doanh số</h1>
                        <p class="text-sm text-gray-500">Xem nhanh doanh thu, số đơn và số lượng sản phẩm theo thời gian</p>
                    </div>
                    <el-button type="primary" :loading="loading" @click="fetchReport">Làm mới</el-button>
                </div>
            </template>

            <el-form :inline="true" label-position="top" class="filters-grid" size="small">
                <el-form-item label="Khoảng thời gian">
                    <el-select v-model="filters.period" placeholder="Chọn khoảng thời gian" @change="handlePeriodChanged">
                        <el-option v-for="option in periodOptions" :key="option.value" :label="option.label" :value="option.value" />
                    </el-select>
                </el-form-item>

                <el-form-item label="Từ ngày" v-if="isCustomPeriod">
                    <el-date-picker v-model="filters.from" type="date" placeholder="Chọn" value-format="YYYY-MM-DD" />
                </el-form-item>

                <el-form-item label="Đến ngày" v-if="isCustomPeriod">
                    <el-date-picker v-model="filters.to" type="date" placeholder="Chọn" value-format="YYYY-MM-DD" />
                </el-form-item>

                <el-form-item label="Gom theo">
                    <el-select v-model="filters.group_by" placeholder="Chọn">
                        <el-option v-for="option in groupOptions" :key="option.value" :label="option.label" :value="option.value" />
                    </el-select>
                </el-form-item>

                <el-form-item>
                    <el-button type="primary" :loading="loading" @click="fetchReport">Xem báo cáo</el-button>
                    <el-button @click="resetFilters" :disabled="loading">Đặt lại</el-button>
                </el-form-item>
            </el-form>
        </el-card>

        <el-row :gutter="16">
            <el-col :xs="24" :md="8">
                <el-card shadow="never" class="stat-card">
                    <div class="stat-title">Doanh thu</div>
                    <div class="stat-value primary">{{ formatCurrency(summary.total_revenue) }}</div>
                    <div class="stat-sub">Tổng doanh thu trong kỳ</div>
                </el-card>
            </el-col>
            <el-col :xs="24" :md="8">
                <el-card shadow="never" class="stat-card">
                    <div class="stat-title">Số đơn hàng</div>
                    <div class="stat-value">{{ formatNumber(summary.total_orders) }}</div>
                    <div class="stat-sub">Đơn đã hoàn tất</div>
                </el-card>
            </el-col>
            <el-col :xs="24" :md="8">
                <el-card shadow="never" class="stat-card">
                    <div class="stat-title">Số lượng sản phẩm</div>
                    <div class="stat-value">{{ formatNumber(summary.total_items) }}</div>
                    <div class="stat-sub">Sản phẩm đã bán</div>
                </el-card>
            </el-col>
        </el-row>

        <el-card shadow="hover">
            <template #header>
                <div class="flex items-center justify-between">
                    <span class="font-semibold text-gray-700">Diễn biến doanh số</span>
                    <span class="text-xs text-gray-500">Gom theo: {{ chart.group_by || 'day' }}</span>
                </div>
            </template>
            <div v-if="chartHasData" ref="chartRef" class="chart-container"></div>
            <div v-else class="chart-empty">Không có dữ liệu để vẽ biểu đồ</div>
            <el-table v-loading="loading" :data="chart.data" size="small" border stripe empty-text="Không có dữ liệu">
                <el-table-column prop="label" label="Mốc" min-width="140" />
                <el-table-column prop="revenue" label="Doanh thu" min-width="140">
                    <template #default="{ row }">{{ formatCurrency(row.revenue) }}</template>
                </el-table-column>
                <el-table-column prop="orders" label="Số đơn" width="120" align="center" />
                <el-table-column prop="items" label="Số lượng" width="120" align="center" />
            </el-table>
        </el-card>

        <el-card v-if="orders.length" shadow="hover">
            <template #header>
                <span class="font-semibold text-gray-700">Danh sách đơn hàng</span>
            </template>
            <el-table :data="orders" size="small" border stripe>
                <el-table-column prop="order_id" label="Mã đơn" width="120" align="center" />
                <el-table-column prop="customer_id" label="Mã khách" width="120" align="center" />
                <el-table-column prop="payment_method" label="Thanh toán" min-width="140" />
                <el-table-column prop="status" label="Trạng thái" width="120" />
                <el-table-column prop="total" label="Tổng tiền" min-width="150">
                    <template #default="{ row }">{{ formatCurrency(row.total) }}</template>
                </el-table-column>
                <el-table-column prop="created_at" label="Ngày tạo" min-width="170" />
                <el-table-column label="Chi tiết" width="140" align="center">
                    <template #default="{ row }">
                        <el-button size="small" type="primary" link @click.stop="openOrderDetail(row)">
                            Xem chi tiết
                        </el-button>
                    </template>
                </el-table-column>
            </el-table>
        </el-card>

        <el-drawer v-model="orderDetailVisible" size="520px" :with-header="false" direction="rtl" class="order-detail-drawer">
            <div v-if="selectedOrder" class="order-detail">
                <header class="order-detail__header">
                    <div>
                        <h2>Đơn hàng #{{ selectedOrder.order_id }}</h2>
                        <p>Ngày tạo: {{ formatDate(selectedOrder.created_at) }}</p>
                    </div>
                    <el-tag :type="statusTagType(selectedOrder.status)" effect="dark">{{ selectedOrder.status }}</el-tag>
                </header>

                <section class="order-detail__meta">
                    <el-descriptions :column="1" border size="small">
                        <el-descriptions-item label="Mã khách">{{ selectedOrder.customer_id }}</el-descriptions-item>
                        <el-descriptions-item label="Thanh toán">{{ selectedOrder.payment_method }}</el-descriptions-item>
                        <el-descriptions-item label="Giảm giá">{{ formatCurrency(selectedOrder.discount || 0) }}</el-descriptions-item>
                        <el-descriptions-item label="Tổng thanh toán">{{ formatCurrency(selectedOrder.total) }}</el-descriptions-item>
                    </el-descriptions>
                </section>

                <section class="order-detail__items">
                    <h3>Sản phẩm</h3>
                    <el-table :data="selectedOrder.items || []" size="small" border>
                        <el-table-column prop="book_name" label="Sách" min-width="200" />
                        <el-table-column prop="quantity" label="SL" width="80" align="center" />
                        <el-table-column label="Đơn giá" width="120" align="center">
                            <template #default="{ row }">{{ formatCurrency(row.unit_price) }}</template>
                        </el-table-column>
                        <el-table-column label="Thành tiền" width="140" align="center">
                            <template #default="{ row }">{{ formatCurrency(row.line_total ?? (row.unit_price * row.quantity)) }}</template>
                        </el-table-column>
                    </el-table>
                </section>
            </div>
            <div v-else class="order-detail__empty">
                <el-empty description="Chọn một đơn hàng để xem chi tiết" />
            </div>
        </el-drawer>
    </section>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { getSalesReport } from '@/api/report'
import * as echarts from 'echarts'

const loading = ref(false)
const summary = reactive({ total_revenue: 0, total_orders: 0, total_items: 0 })
const chart = reactive({ group_by: 'day', data: [] })
const orders = ref([])
const chartRef = ref(null)
let chartInstance = null
const chartHasData = computed(() => Array.isArray(chart.data) && chart.data.length > 0)
const orderDetailVisible = ref(false)
const selectedOrder = ref(null)

const STATUS_TAG_TYPE = {
    pending: 'warning',
    processing: 'info',
    shipped: 'primary',
    completed: 'success',
    cancelled: 'danger'
}

const filters = reactive({
    period: 'this_month',
    from: '',
    to: '',
    group_by: 'day'
})

const periodOptions = [
    { label: 'Hôm nay', value: 'today' },
    { label: 'Hôm qua', value: 'yesterday' },
    { label: 'Tuần này', value: 'this_week' },
    { label: 'Tuần trước', value: 'last_week' },
    { label: 'Tháng này', value: 'this_month' },
    { label: 'Tháng trước', value: 'last_month' },
    { label: 'Năm nay', value: 'this_year' },
    { label: 'Tuỳ chọn', value: 'custom' }
]

const groupOptions = [
    { label: 'Theo ngày', value: 'day' },
    { label: 'Theo tuần', value: 'week' },
    { label: 'Theo tháng', value: 'month' }
]

const isCustomPeriod = computed(() => filters.period === 'custom')

const handlePeriodChanged = () => {
    if (filters.period !== 'custom') {
        filters.from = ''
        filters.to = ''
    }
}

const buildQuery = () => {
    const query = {}
    Object.entries(filters).forEach(([key, value]) => {
        if (value === '' || value === null || value === undefined) return
        if ((key === 'from' || key === 'to') && !isCustomPeriod.value) return
        query[key] = value
    })

    if (isCustomPeriod.value) {
        if (!filters.from || !filters.to) {
            throw new Error('Vui lòng chọn đầy đủ từ ngày và đến ngày')
        }
    }

    query.include_orders = true
    return query
}

const fetchReport = () => {
    let query
    try {
        query = buildQuery()
    } catch (error) {
        ElMessage.warning(error.message)
        return
    }

    loading.value = true
    getSalesReport(query)
        .then((res) => {
            const data = res || {}
            const newSummary = data.summary || {}
            summary.total_revenue = newSummary.total_revenue || 0
            summary.total_orders = newSummary.total_orders || 0
            summary.total_items = newSummary.total_items || 0

            chart.group_by = data.chart?.group_by || 'day'
            chart.data = data.chart?.data || []

            orders.value = data.orders || []

            nextTick(renderChart)
        })
        .catch(() => {
            ElMessage.error('Không thể tải dữ liệu báo cáo')
        })
        .finally(() => {
            loading.value = false
        })
}

const resetFilters = () => {
    filters.period = 'this_month'
    filters.from = ''
    filters.to = ''
    filters.group_by = 'day'
    fetchReport()
}

const formatCurrency = (value) => {
    if (typeof value !== 'number') return '0 ₫'
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value)
}

const formatNumber = (value) => {
    if (typeof value !== 'number') return '0'
    return new Intl.NumberFormat('vi-VN').format(value)
}

const formatDate = (value) => {
    if (!value) return '--'
    return new Date(value).toLocaleString('vi-VN', { hour12: false })
}

const statusTagType = (status) => STATUS_TAG_TYPE[String(status || '').toLowerCase()] || 'info'

const disposeChart = () => {
    if (chartInstance) {
        chartInstance.dispose()
        chartInstance = null
    }
}

const renderChart = () => {
    if (!chartHasData.value) {
        disposeChart()
        return
    }

    if (!chartRef.value) return

    if (!chartInstance) {
        chartInstance = echarts.init(chartRef.value)
    }

    const categories = chart.data.map((item) => item.label)
    const revenues = chart.data.map((item) => Number(item.revenue || 0))
    const ordersCount = chart.data.map((item) => Number(item.orders || 0))
    const itemsCount = chart.data.map((item) => Number(item.items || 0))

    chartInstance.setOption({
        color: ['#2563eb', '#8b5cf6', '#10b981'],
        tooltip: {
            trigger: 'axis',
            axisPointer: { type: 'cross' },
            backgroundColor: 'rgba(15, 23, 42, 0.9)',
            borderWidth: 0,
            textStyle: { color: '#e2e8f0' },
            formatter: (params) => {
                const header = `<strong>${params[0].axisValue}</strong>`
                const lines = params.map((param) => {
                    let valueFormatted
                    if (param.seriesName === 'Doanh thu') {
                        valueFormatted = formatCurrency(param.value)
                    } else if (param.seriesName === 'Số đơn') {
                        valueFormatted = `${formatNumber(param.value)} đơn`
                    } else {
                        valueFormatted = `${formatNumber(param.value)} sản phẩm`
                    }
                    return `${param.marker} ${param.seriesName}: ${valueFormatted}`
                })
                return [header, ...lines].join('<br/>')
            }
        },
        legend: {
            data: ['Doanh thu', 'Số đơn', 'Số lượng'],
            top: 10
        },
        grid: { left: 60, right: 40, top: 60, bottom: 50 },
        xAxis: {
            type: 'category',
            boundaryGap: true,
            data: categories,
            axisLabel: { color: '#4b5563' },
            axisLine: { lineStyle: { color: '#cbd5f5' } }
        },
        yAxis: [
            {
                type: 'value',
                name: 'Doanh thu',
                axisLabel: {
                    color: '#4b5563',
                    formatter: (value) => formatCurrency(value).replace('₫', '')
                },
                splitLine: { lineStyle: { color: '#e5e7eb' } }
            },
            {
                type: 'value',
                name: 'Số đơn / Sản phẩm',
                axisLabel: { color: '#4b5563' },
                splitLine: { show: false }
            }
        ],
        series: [
            {
                name: 'Doanh thu',
                type: 'line',
                smooth: true,
                symbol: 'circle',
                symbolSize: 8,
                lineStyle: { width: 3 },
                areaStyle: { opacity: 0.15 },
                data: revenues
            },
            {
                name: 'Số đơn',
                type: 'bar',
                yAxisIndex: 1,
                barWidth: '28%',
                itemStyle: { borderRadius: [6, 6, 0, 0] },
                data: ordersCount
            },
            {
                name: 'Số lượng',
                type: 'bar',
                yAxisIndex: 1,
                barWidth: '28%',
                itemStyle: { borderRadius: [6, 6, 0, 0] },
                data: itemsCount
            }
        ]
    })

    chartInstance.resize()
}

const handleResize = () => {
    if (chartInstance) {
        chartInstance.resize()
    }
}

const openOrderDetail = (order) => {
    selectedOrder.value = order
    orderDetailVisible.value = true
}

watch(
    () => chart.data,
    () => nextTick(renderChart),
    { deep: true }
)

watch(
    () => chart.group_by,
    () => nextTick(renderChart)
)

onMounted(() => {
    window.addEventListener('resize', handleResize)
    fetchReport()
})

onBeforeUnmount(() => {
    window.removeEventListener('resize', handleResize)
    disposeChart()
})
</script>

<style scoped>
.report-page {
    background-color: #f5f7fb;
}

.filters-grid {
    display: grid;
    gap: 16px;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    align-items: end;
}

.stat-card {
    border-radius: 12px;
    border: 1px solid #eef2ff;
    background-color: #ffffff;
    transition: transform 0.2s ease;
}

.stat-card:hover {
    transform: translateY(-2px);
}

.stat-title {
    font-size: 0.9rem;
    color: #6b7280;
    margin-bottom: 4px;
}

.stat-value {
    font-size: 1.8rem;
    font-weight: 600;
    color: #1f2937;
}

.stat-value.primary {
    color: #3b82f6;
}

.stat-sub {
    font-size: 0.8rem;
    color: #9ca3af;
    margin-top: 4px;
}

.report-page :deep(.el-card__header) {
    background-color: #fafbff;
}

.chart-container {
    width: 100%;
    height: 340px;
    margin-bottom: 16px;
}

.chart-empty {
    padding: 36px 0;
    text-align: center;
    color: #9ca3af;
    font-size: 0.9rem;
}

.order-detail-drawer {
    padding: 0;
}

.order-detail {
    display: flex;
    flex-direction: column;
    gap: 16px;
    height: 100%;
    padding: 20px;
}

.order-detail__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
}

.order-detail__header h2 {
    font-size: 1.2rem;
    font-weight: 600;
    margin-bottom: 4px;
}

.order-detail__header p {
    margin: 0;
    color: #6b7280;
    font-size: 0.85rem;
}

.order-detail__items h3 {
    font-size: 1rem;
    margin-bottom: 8px;
}

.order-detail__empty {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
}
</style>