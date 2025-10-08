<template>
  <div class="cart-page">
    <div class="container">
      <h1 class="page-title">Giỏ hàng của bạn</h1>

      <div v-if="cart.length === 0" class="empty-state">
        <p>Giỏ hàng đang trống. Hãy thêm vài cuốn sách yêu thích nhé 📚</p>
        <router-link to="/" class="btn-continue">Tiếp tục mua sắm</router-link>
      </div>

      <div v-else class="cart-grid">
        <div class="cart-items">
          <div v-for="item in cart" :key="item.masach" class="cart-row">
            <img class="thumb" :src="getImage(item.anhsach)" :alt="item.tensach" />
            <div class="info">
              <h3 class="title">{{ item.tensach }}</h3>
              <p class="meta">Mã: {{ item.masach }}</p>
              <p class="price">{{ formatPrice(item.gia) }}</p>
              <div class="qty-row">
                <button class="qty-btn" @click="decrease(item)">-</button>
                <input class="qty-input" type="number" v-model.number="item.soluong" min="1" @change="onQtyChange(item)" />
                <button class="qty-btn" @click="increase(item)">+</button>
              </div>
            </div>
            <div class="line-right">
              <p class="sub">{{ formatPrice(item.gia * item.soluong) }}</p>
              <button class="remove" @click="removeItem(item.masach)">Xóa</button>
            </div>
          </div>
        </div>

        <aside class="summary">
          <h2>Đơn hàng</h2>
          <div class="discount-row">
            <label for="discount">Mã giảm giá</label>
            <div style="display:flex; gap:8px; margin-top:6px;">
              <input id="discount" v-model="discountCode" placeholder="Nhập mã giảm giá" />
              <button class="btn-apply" @click="applyDiscount">Áp dụng</button>
            </div>
            <p v-if="discountMessage" style="color:#b33;margin-top:6px">{{ discountMessage }}</p>
          </div>
          <div class="summary-row">
            <span>Subtotal</span>
            <span>
              <span v-if="discountDetail" style="text-decoration:line-through;color:#999;margin-right:8px">{{ formatPrice(subtotal) }}</span>
              <span v-else>{{ formatPrice(subtotal) }}</span>
            </span>
          </div>
          <div v-if="discountDetail" class="summary-row">
            <span>Giảm ({{ discountDetail?.code }})</span>
            <span>-{{ formatPrice(discountAmount) }}</span>
          </div>
          <div class="summary-row total">
            <strong>Tổng</strong>
            <strong>{{ formatPrice(total) }}</strong>
          </div>

          <div class="summary-actions">
            <button class="btn-checkout" @click="checkout">Thanh toán</button>
            <button class="btn-clear" @click="clearCart">Xóa giỏ hàng</button>
          </div>
        </aside>
      </div>
    </div>
  </div>
  <!-- QR Modal -->
  <div v-if="showQr" class="qr-modal">
    <div class="qr-backdrop" @click="showQr=false"></div>
    <div class="qr-box">
      <h3>Thanh toán bằng VietQR</h3>
      <img :src="qrUrl" alt="VietQR" class="qr-image" />
      <p class="note">Quét QR bằng ứng dụng ngân hàng để hoàn tất thanh toán.</p>
      <div class="qr-actions">
        <button class="btn-checkout" @click="saveOrderAndClear">Đã thanh toán — Lưu đơn</button>
        <button class="btn-clear" @click="showQr=false">Đóng</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getCart, saveCart, getCartDiscount, setCartDiscount, clearCartDiscount, getCartDiscountDetail, setCartDiscountDetail, clearCartDiscountDetail } from '@/api/cart'
import axios from 'axios'
import { createOrder } from '@/api/order'
import { emit as emitEvent } from '@/utils/eventBus'
import request from '@/api/request'

const router = useRouter()
const cart = ref([])
const qrUrl = ref('')
const showQr = ref(false)
const discountCode = ref('')
const discountMessage = ref('')
const discountDetail = ref(null)

onMounted(() => {
  cart.value = getCart()
  discountCode.value = getCartDiscount()
  discountDetail.value = getCartDiscountDetail()
})

function getImage(filename) {
  if (!filename) return '/assets/img/cart/cat-img-1.jpg'
  try {
    const s = String(filename || '')
    if (/^https?:\/\//i.test(s)) return s
    return `/uploads/book/${s.replace(/^\/+/, '')}`
  } catch (e) {
    return '/assets/img/cart/cat-img-1.jpg'
  }
}

function formatPrice(v) {
  const n = Number(v || 0)
  return n.toLocaleString('vi-VN') + '₫'
}

const subtotal = computed(() => cart.value.reduce((s, it) => s + Number(it.gia || 0) * Number(it.soluong || 0), 0))
const discountAmount = computed(() => {
  const d = discountDetail.value
  return d && Number(d.amount) ? Number(d.amount) : 0
})
const total = computed(() => Math.max(0, subtotal.value - discountAmount.value))

function saveAndEmit() {
  saveCart(cart.value)
}

function removeItem(masach) {
  cart.value = cart.value.filter((it) => it.masach !== masach)
  saveAndEmit()
}

function clearCart() {
  cart.value = []
  try { localStorage.removeItem('cart') } catch (e) {}
  try { clearCartDiscount() } catch (e) {}
  try { clearCartDiscountDetail() } catch (e) {}
  // emit a cart-changed event so header updates
  try { if (typeof emitEvent === 'function') emitEvent('cart-changed') } catch (e) {}
}

function increase(item) {
  item.soluong = Number(item.soluong || 0) + 1
  saveAndEmit()
}

function decrease(item) {
  if ((Number(item.soluong) || 1) <= 1) return
  item.soluong = Number(item.soluong) - 1
  saveAndEmit()
}

function onQtyChange(item) {
  if ((Number(item.soluong) || 0) < 1) item.soluong = 1
  saveAndEmit()
}

function checkout() {
  if (cart.value.length === 0) {
    alert('Giỏ hàng trống')
    return
  }
  // build vietqr image url (server will create order id)
  const amount = total.value
  // encode addInfo: 'thanh toan don hang' (no client-side order code)
  const addInfo = encodeURIComponent(`thanh toan don hang`)
  const url = `https://img.vietqr.io/image/vietcombank-KaiiKaii-print.png?amount=${amount}&addInfo=${addInfo}&accountName=${encodeURIComponent('Dang Quoc Khang')}`
  qrUrl.value = url
  showQr.value = true
}

async function saveOrderAndClear() {
  try {
    const payload = {
      manguoidung: 2, // TODO: lấy từ auth nếu có
      items: cart.value.map(i => ({
        masach: i.masach,
        gia: i.gia,
        soluong: i.soluong
      }))
    }
  // include discount code if present (backend will validate and apply)
    if (discountCode.value) {
      // If user entered a code but we don't have a validated discountDetail, try validating now
      if (!discountDetail.value) {
        try {
          await applyDiscount()
        } catch (e) {
          // applyDiscount already sets discountMessage; continue to prompt below
        }
      }

      if (!discountDetail.value) {
        // validation failed or couldn't be applied — ask user whether to continue without the code
        const cont = confirm('Mã giảm giá không hợp lệ hoặc chưa được áp dụng. Tiếp tục thanh toán mà không dùng mã?')
        if (!cont) {
          // user chose to cancel; abort order save so they can fix the code
          return
        }
        // user wants to continue without code: clear local discount info
        try { setCartDiscount('') } catch (e) {}
        try { clearCartDiscountDetail() } catch (e) {}
      } else {
        // validated: include the discount fields
        payload.MA_GIAM_GIA = discountCode.value
        payload.ma_code = discountCode.value
      }
    }

    const res = await createOrder(payload)

    // `createOrder` uses the request wrapper which returns `response.data` directly
    if (res?.success) {
      const madonhang = res.madonhang
      alert(madonhang ? `Đã lưu đơn hàng ${madonhang}` : 'Đã lưu đơn hàng')
      // clear local cart and notify other parts of the app to refresh (books stock changed)
  clearCart()
  try { setCartDiscount('') } catch (e) {}
  try { clearCartDiscountDetail() } catch (e) {}
  try { if (typeof emitEvent === 'function') emitEvent('books-changed') } catch (e) {}
      showQr.value = false
    } else {
      console.error('API trả về lỗi', res)
      // If backend returns message about invalid discount, show it; otherwise generic
      const msg = res?.message || res?.data?.message || 'Có lỗi khi lưu đơn hàng'
      alert(msg)
    }
  } catch (e) {
    console.error(e)
    alert('Có lỗi khi lưu đơn hàng')
  }
}

async function applyDiscount() {
  // Validate discount by fetching discounts list and applying rules client-side
  const code = String(discountCode.value || '').trim()
  if (!code) {
    discountMessage.value = 'Vui lòng nhập mã giảm giá'
    return
  }
  discountMessage.value = 'Đang kiểm tra mã...'
  try {
    // call backend validate endpoint which returns exact discount amount and code info
    const res = await request({ url: '/discounts/validate', method: 'post', data: { ma_code: code, tongtien: subtotal.value } })
    // response from DiscountController::validateCode: { success: true, discount, code }
    if (!res || !res.success) {
      discountMessage.value = res?.message || 'Mã giảm giá không hợp lệ'
      return
    }
    const amount = Number(res.discount || 0)
    const detail = { code, amount, meta: res.code || null }
    setCartDiscount(code)
    setCartDiscountDetail(detail)
    discountDetail.value = detail
    discountMessage.value = `Đã áp dụng mã ${code}`
  } catch (e) {
    console.error(e)
    discountMessage.value = e?.response?.data?.message || 'Lỗi khi kiểm tra mã'
  }
}
</script>

<style scoped>
.cart-page .container {
  max-width: 1100px;
  margin: 36px auto;
  padding: 0 16px;
}
.page-title { font-size: 28px; margin-bottom: 18px; }
.empty-state { text-align: center; padding: 40px; border: 1px dashed #ddd; border-radius: 8px; }
.btn-continue { display:inline-block; margin-top:12px; padding:8px 14px; background:#007bff; color:#fff; border-radius:6px; }
.cart-grid { display:flex; gap:24px; align-items:flex-start; }
.cart-items { flex:1; }
.cart-row { display:flex; gap:16px; align-items:center; padding:14px; border-radius:10px; background:#fff; box-shadow:0 6px 18px rgba(11,22,40,0.03); margin-bottom:12px; }
.cart-row .thumb { width:92px; height:124px; object-fit:cover; border-radius:6px; }
.cart-row .info { flex:1; }
.cart-row .title { font-size:16px; margin:0 0 6px 0; }
.cart-row .meta { font-size:12px; color:#777; margin-bottom:8px }
.cart-row .price { color:#d9534f; font-weight:700; margin-bottom:8px }
.qty-row { display:flex; align-items:center; gap:8px }
.qty-btn { width:34px; height:34px; border-radius:6px; border:1px solid #e3e7ef; background:#fff; cursor:pointer }
.qty-input { width:64px; text-align:center; padding:6px; border:1px solid #eee; border-radius:6px }
.line-right { width:140px; text-align:right }
.line-right .sub { font-weight:700; margin-bottom:10px }
.remove { background:transparent; color:#777; border:none; cursor:pointer }
.summary { width:320px; padding:20px; border-radius:10px; background:linear-gradient(180deg,#fff,#f8fbff); box-shadow:0 6px 18px rgba(11,22,40,0.04) }
.summary h2 { margin-top:0 }
.summary-row { display:flex; justify-content:space-between; padding:10px 0; border-bottom:1px dashed #eee }
.summary-row.total { border-bottom:none; font-size:18px; margin-top:10px }
.summary-actions { display:flex; gap:10px; margin-top:16px }
.btn-checkout { flex:1; padding:10px 12px; background:#007bff; color:#fff; border:none; border-radius:8px; cursor:pointer }
.btn-clear { flex:1; padding:10px 12px; background:#fff; border:1px solid #e6a6a6; color:#c0392b; border-radius:8px; cursor:pointer }

@media (max-width: 900px) {
  .cart-grid { flex-direction:column }
  .summary { width:100% }
}

/* QR modal */
.qr-modal { position:fixed; inset:0; display:flex; align-items:center; justify-content:center; z-index:1000 }
.qr-backdrop { position:absolute; inset:0; background:rgba(0,0,0,0.45) }
.qr-box { position:relative; z-index:1010; background:#fff; padding:20px; border-radius:12px; width:360px; max-width:95%; text-align:center }
.qr-image { width:260px; height:260px; object-fit:contain; margin:10px auto }
.qr-actions { display:flex; gap:10px; margin-top:12px }
.note { font-size:13px; color:#444 }
</style>
