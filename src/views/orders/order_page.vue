<script setup>
import { ref, onMounted, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getOrders, getOrderDetail, cancelOrder } from '@/api/order'
import '@/assets/css/order.css'

/* ===== Helpers thay cho ?. và ?? ===== */
const nn  = (v, d = undefined) => (v == null ? d : v) // nullish-coalescing
const get = (obj, path) => path.reduce((o, k) => (o == null ? o : o[k]), obj)

/* ================== STATE ================== */
const loading  = ref(false)
const status   = ref('')          // '', pending, processing, shipped, completed, cancelled
const page     = ref(1)
const perPage  = ref(10)

const rows     = ref([])          // danh sách đơn
const total    = ref(0)           // tổng bản ghi (paginate)
const detail   = ref(null)        // dữ liệu chi tiết
const drawer   = ref(false)       // mở/đóng ngăn kéo chi tiết

/* ================== HELPERS ================== */
const VN = 'vi-VN'
const formatVND  = (n) => Number(n || 0).toLocaleString(VN) + ' đ'
const formatDate = (d) => d ? new Date(d).toLocaleString(VN, { hour12: false }) : '--'

// map trạng thái -> nhãn + màu
const STATUS_MAP = {
  pending:    { label: 'Chờ xác nhận', type: 'warning' },
  processing: { label: 'Đang xử lý',   type: 'primary' },
  shipped:    { label: 'Đã giao',       type: 'info' },
  completed:  { label: 'Hoàn tất',      type: 'success' },
  cancelled:  { label: 'Đã hủy',        type: 'danger' },
}
const statusLabel = (s) => (STATUS_MAP[s] && STATUS_MAP[s].label) || s || '--'
const statusType  = (s) => (STATUS_MAP[s] && STATUS_MAP[s].type)  || 'info'

const canCancel = (row) =>
  ['pending', 'processing'].includes(String((row && row.TRANGTHAI) || '').toLowerCase())

// Chuẩn hoá response từ BE (trả mảng hoặc paginate)
const pickData = (res) => {
  if (Array.isArray(res)) {
    total.value = res.length
    return res
  }
  if (Array.isArray(get(res, ['data']))) {
    const data = get(res, ['data'])
    total.value = nn(get(res, ['total']), data.length)
    return data
  }
  if (Array.isArray(get(res, ['data', 'data']))) {
    total.value = nn(get(res, ['data', 'total']), 0)
    return get(res, ['data', 'data'])
  }
  return []
}

/* ================== API ================== */
const load = async () => {
  loading.value = true
  try {
    const query = {
      page: page.value,
      per_page: perPage.value,
      status: status.value || undefined,
    }
    const res = await getOrders(query)
    rows.value = pickData(res).map(o => ({
      MADONHANG: nn(o.MADONHANG, o.id),
      TRANGTHAI: String(nn(o.TRANGTHAI, nn(o.status, ''))).toLowerCase(),
      TONGTIEN:  nn(o.TONGTIEN,  o.total),
      GIAMGIA:   nn(o.GIAMGIA,   nn(o.discount, 0)),     // ➕ GIẢM GIÁ
      NGAYTAO:   nn(o.NGAYTAO,   o.created_at),
      __raw: o,
    }))
  } catch (e) {
    ElMessage.error(nn(get(e, ['response','data','message']), 'Không tải được danh sách đơn hàng'))
  } finally {
    loading.value = false
  }
}

const onDetail = async (row) => {
  try {
    detail.value = null
    drawer.value = true
    detail.value = await getOrderDetail(row.MADONHANG)
  } catch {
    ElMessage.error('Không tải được chi tiết đơn hàng')
  }
}

const onCancel = async (row) => {
  await ElMessageBox.confirm('Bạn chắc chắn muốn hủy đơn này?', 'Xác nhận', { type:'warning' })
  await cancelOrder(row.MADONHANG)
  ElMessage.success('Đã hủy đơn')
  load()
}

/* ================== COMPUTED ================== */
const subtitle = computed(() => {
  if (!status.value) return 'Tất cả đơn hàng'
  return `Trạng thái: ${statusLabel(status.value)}`
})

// Gom tính toán tổng tiền để template gọn, không cần ?. / ??
const computedTotals = computed(() => {
  const d = detail.value
  const order   = (d && d.order)   ? d.order   : {}
  const summary = (d && d.summary) ? d.summary : {}

  const subtotal = nn(summary.subtotal, nn(order.TONGTIEN, 0))
  const discount = nn(summary.discount, nn(order.GIAMGIA, 0))
  const shipping = nn(summary.shipping, 0)
  const grand    = nn(summary.grand_total, subtotal - discount + shipping)

  return { subtotal, discount, shipping, grand }
})

onMounted(load)
</script>

<template>
  <div class="page-wrap">
    <!-- HERO -->
    <section class="hero">
      <h1 class="hero__title">Lịch sử đơn hàng</h1>
      <p class="hero__subtitle">{{ subtitle }}</p>
    </section>

    <!-- CONTENT CARD -->
    <section class="container">
      <!-- Filter pills + per page -->
      <div class="toolbar">
        <div class="pill-group">
          <button
            class="pill"
            :class="{ 'pill--active': status === '' }"
            @click="status=''; page=1; load()"
          >
            Tất cả
          </button>

          <button
            v-for="k in ['pending','processing','shipped','completed','cancelled']"
            :key="k"
            class="pill"
            :class="{ 'pill--active': status === k }"
            @click="status=k; page=1; load()"
          >
            {{ statusLabel(k) }}
          </button>
        </div>

        <div class="right">
          <label class="per">
            <span>Hiển thị:</span>
            <select v-model="perPage" @change="page=1; load()">
              <option :value="5">5</option>
              <option :value="10">10</option>
              <option :value="20">20</option>
            </select>
          </label>
        </div>
      </div>

      <!-- Table -->
      <el-skeleton :loading="loading" animated :rows="4" class="mb-4">
        <el-table
          :data="rows"
          border
          stripe
          class="order-table"
          empty-text="Chưa có đơn hàng nào"
        >
          <el-table-column prop="MADONHANG" label="Mã đơn" width="120" />
          <el-table-column label="Trạng thái" width="180">
            <template #default="{ row }">
              <el-tag :type="statusType(row.TRANGTHAI)" round>
                {{ statusLabel(row.TRANGTHAI) }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="Tổng tiền" width="160">
            <template #default="{ row }">
              {{ formatVND(row.TONGTIEN) }}
            </template>
          </el-table-column>

          <!-- ➕ CỘT GIẢM GIÁ -->
          <el-table-column label="Giảm giá" width="140">
            <template #default="{ row }">
              -{{ formatVND(row.GIAMGIA) }}
            </template>
          </el-table-column>

          <el-table-column label="Thời gian tạo" width="220">
            <template #default="{ row }">
              {{ formatDate(row.NGAYTAO) }}
            </template>
          </el-table-column>

          <!-- hành động -->
          <el-table-column label="Hành động" width="232">
            <template #default="{ row }">
              <el-button size="small" type="primary" @click="onDetail(row)">Chi tiết</el-button>
              <el-button
                size="small"
                type="danger"
                :disabled="!canCancel(row)"
                @click="onCancel(row)"
              >
                Hủy đơn
              </el-button>
            </template>
          </el-table-column>
        </el-table>
      </el-skeleton>

      <!-- Pagination -->
      <div class="pagination" v-if="total > perPage">
        <el-pagination
          background
          layout="prev, pager, next"
          :total="total"
          :page-size="perPage"
          :current-page="page"
          @current-change="(p)=>{ page=p; load() }"
        />
      </div>
    </section>

    <!-- Drawer: Order detail -->
    <el-drawer
      v-model="drawer"
      :with-header="false"
      direction="rtl"
      size="700px"
      class="detail-drawer"
    >
      <div class="drawer-head">
        <div class="drawer-title">Chi tiết đơn hàng</div>
        <div class="drawer-sub">
          <template v-if="detail && detail.order">
            <b>Mã đơn:</b> {{ detail.order.MADONHANG }}
            &nbsp;•&nbsp;
            <b>Trạng thái:</b>
            <el-tag :type="statusType(detail.order.TRANGTHAI)" round>
              {{ statusLabel(detail.order.TRANGTHAI) }}
            </el-tag>
            &nbsp;•&nbsp;
            <b>Tổng:</b> {{ formatVND(detail.order.TONGTIEN) }}
            &nbsp;•&nbsp;
            <b>Giảm giá:</b>
            -{{ formatVND((detail.order.GIAMGIA != null ? detail.order.GIAMGIA : 0)) }}
          </template>
        </div>
      </div>

      <div v-if="!detail" class="p-4">
        <el-skeleton animated :rows="6" />
      </div>

      <div v-else class="p-4">
        <el-table
          :data="(detail && detail.items) ? detail.items : ((detail && detail.details) ? detail.details : [])"
          border
        >
          <el-table-column prop="TENSACH" label="Sách" min-width="220" />
          <el-table-column prop="SOLUONG" label="SL" width="90" align="center" />
          <el-table-column label="Giá" width="140">
            <template #default="{ row }">
              {{ formatVND(row.GIABAN) }}
            </template>
          </el-table-column>
          <el-table-column label="Thành tiền" width="160">
            <template #default="{ row }">
              {{ formatVND((row.THANHTIEN != null ? row.THANHTIEN : (row.GIABAN * row.SOLUONG))) }}
            </template>
          </el-table-column>
        </el-table>

        <div class="total-box">
          <div class="line">
            <span>Tạm tính</span>
            <b>{{ formatVND(computedTotals.subtotal) }}</b>
          </div>
          <div class="line">
            <span>Giảm giá</span>
            <b>-{{ formatVND(computedTotals.discount) }}</b>
          </div>
          <div class="line">
            <span>Phí vận chuyển</span>
            <b>{{ formatVND(computedTotals.shipping) }}</b>
          </div>
          <div class="line grand">
            <span>Tổng thanh toán</span>
            <b>{{ formatVND(computedTotals.grand) }}</b>
          </div>
        </div>
      </div>
    </el-drawer>
  </div>
</template>
