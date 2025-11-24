<template>
    <div class="bg-white min-h-screen min-w-screen">
        <div class="bg-white shadow-2xl rounded-lg p-8 max-w-md mx-auto mt-20">
            <h2 class="text-2xl font-bold mb-6 text-center">Đăng nhập</h2>
            <el-form ref="formRef" label-width="auto" :model="form" :rules="formRules" @keypress.enter="login">
                <el-form-item label="Email" class="mb-6" prop="email">
                    <el-input v-model="form.email" placeholder="Nhập email"></el-input>
                </el-form-item>
                <el-form-item label="Mật khẩu" class="mb-10" prop="password">
                    <el-input v-model="form.password" type="password" :show-password="true" placeholder="Nhập mật khẩu"></el-input>
                </el-form-item>
                <p class="text-sm mb-2 text-right underline text-blue-500 cursor-pointer"
                    @click="handleShowDialogForgotPassword">Quên mật khẩu?</p>
                <div class="flex flex-col items-center justify-center gap-2">
                    <el-button type="primary" class="w-full" @click="login" :loading="loading">Đăng nhập</el-button>
                    <el-button type="danger" class="w-full !m-0" @click="loginWithGoogle" :loading="loading">
                        <i class="fa-brands fa-google mr-2"></i><span> Đăng nhập với Google</span>
                    </el-button>

                </div>
            </el-form>
            <p class="my-3 text-sm">Chưa có tài khoản?
                <router-link to="/register">
                    <span class="font-bold text-blue-500 underline">Đăng ký ngay</span>
                </router-link>
            </p>
        </div>
    </div>
    <DialogForgotPassword ref="dialogForgotPassword"></DialogForgotPassword>
</template>

<script setup>
import { ref } from 'vue';
import store from '@/store'
import DialogForgotPassword from './dialog-forgot-password.vue';
import request from '@/api/request'
import router from '@/router'


const form = ref({
    email: '',
    password: ''
})
const formRef = ref(null);
const loading = ref(false);
const formRules = {
    email: [
        { required: true, message: 'Vui lòng nhập email', trigger: 'blur' },
        { type: 'email', message: 'Email không hợp lệ', trigger: ['blur', 'change'] }
    ],
    password: [
        { required: true, message: 'Vui lòng nhập mật khẩu', trigger: 'blur' },
    ]
};
const dialogForgotPassword = ref(null);

// ---------------- Methods ----------------
const login = () => {
    formRef.value.validate((valid) => {
        if (valid) {
            loading.value = true;
            store.dispatch('user/login', form.value).finally(() => {
                loading.value = false;
            });
        }
    });

};

const handleShowDialogForgotPassword = () => {
    dialogForgotPassword.value.showDialog();
};


function googleLoginPopup() {
    return new Promise((resolve, reject) => {

        const client = google.accounts.oauth2.initTokenClient({
            client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
            scope: "email profile openid",
            callback: async (response) => {
                if (!response.access_token) {
                    return reject("Không lấy được access_token");
                }

                // Lấy thông tin user từ Google API
                const userInfo = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
                    headers: {
                        Authorization: `Bearer ${response.access_token}`
                    }
                }).then(res => res.json());

                resolve(userInfo);
                // userInfo có {email, name, picture, ...}
            }
        });

        client.requestAccessToken(); // Mở popup Google
    });
}

async function loginWithGoogle() {
    const googleUser = await googleLoginPopup();

    const res = await request({
        url: "/auth/google/login",
        method: "post",
        data: {
            email: googleUser.email,
            name: googleUser.name,
            avatar: googleUser.picture
        }
    });

    // Lưu token vào localStorage
    if (res.access_token) {
        localStorage.setItem('user', JSON.stringify(res.user))
        localStorage.setItem('token', res.access_token)
    }
    router.push({ name: 'home' });
}


</script>