<script setup>
import { ref, onMounted, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getOrders, getOrderDetail, cancelOrder } from '@/api/order'
import '@/assets/css/order.css'

/* ================== STATE ================== */
const loading  = ref(false)
const status   = ref('')         
const page     = ref(1)
const perPage  = ref(10)

const rows     = ref([])          
const total    = ref(0)           
const detail   = ref(null)        
const drawer   = ref(false)       

/* ================== HELPERS ================== */
const VN = 'vi-VN'
const formatVND  = (n) => Number(n || 0).toLocaleString(VN) + ' đ'
const formatDate = (d) => d ? new Date(d).toLocaleString(VN, { hour12: false }) : '--'

const STATUS_MAP = {
  pending:    { label: 'Chờ xác nhận', type: 'warning' },
  processing: { label: 'Đang xử lý',   type: 'primary' },
  shipped:    { label: 'Đã giao',      type: 'info' },
  completed:  { label: 'Hoàn tất',     type: 'success' },
  cancelled:  { label: 'Đã hủy',       type: 'danger' },
}
const statusLabel = (s) => (STATUS_MAP[s] && STATUS_MAP[s].label) || s || '--'
const statusType  = (s) => (STATUS_MAP[s] && STATUS_MAP[s].type)  || 'info'

const canCancel = (row) =>
  ['pending', 'processing'].includes(String((row && row.TRANGTHAI) || '').toLowerCase())

/* ================== API ================== */
const pickData = (res) => {
  if (Array.isArray(res)) {
    total.value = res.length
    return res
  }
  if (Array.isArray(res && res.data)) {
    total.value = res.total || res.data.length
    return res.data
  }
  if (Array.isArray(res && res.data && res.data.data)) {
    total.value = res.data.total || 0
    return res.data.data
  }
  return []
}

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
      MADONHANG: o.MADONHANG || o.id,
      TRANGTHAI: String(o.TRANGTHAI || o.status || '').toLowerCase(),
      TONGTIEN:  o.TONGTIEN  || o.total,
      GIAMGIA:   o.GIAMGIA   || o.discount || 0,
      NGAYTAO:   o.NGAYTAO   || o.created_at,
      __raw: o,
    }))
  } catch (e) {
    ElMessage.error((e && e.response && e.response.data && e.response.data.message) || 'Không tải được danh sách đơn hàng')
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

onMounted(load)
</script>
