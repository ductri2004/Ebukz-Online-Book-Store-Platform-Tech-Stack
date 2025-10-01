<template>
    <div class="bg-white min-h-screen min-w-screen">
        <div class="bg-white shadow-2xl rounded-lg p-8 max-w-md mx-auto mt-20">
            <h2 class="text-2xl font-bold mb-6 text-center">Đăng ký</h2>
            <el-form ref="formRef" label-width="auto" :model="form" :rules="formRules">
                <el-form-item label="Tên" class="mb-6" prop="name">
                    <el-input v-model="form.name" placeholder="Nhập tên"></el-input>
                </el-form-item>
                <el-form-item label="Email" class="mb-6" prop="email">
                    <el-input v-model="form.email" placeholder="Nhập email"></el-input>
                </el-form-item>
                <el-form-item label="Mật khẩu" class="mb-10" prop="password">
                    <el-input v-model="form.password" type="password" placeholder="Nhập mật khẩu"></el-input>
                </el-form-item>
                <el-form-item label="Ngày sinh" class="mb-6" prop="dayOfBirth">
                    <el-date-picker v-model="form.dayOfBirth" type="date" placeholder="Chọn ngày sinh"
                        format="DD/MM/YYYY" value-format="YYYY-MM-DD" style="width: 100%;"></el-date-picker>
                </el-form-item>
                <el-form-item label="Giới tính" class="mb-6" prop="gender">
                    <el-select v-model="form.gender" placeholder="Chọn giới tính">
                        <el-option label="Nữ" :value="0"></el-option>
                        <el-option label="Nam" :value="1"></el-option>
                    </el-select>
                </el-form-item>
                <el-form-item label="Địa chỉ" class="mb-10" prop="address">
                    <el-input v-model="form.address" placeholder="Nhập địa chỉ"></el-input>
                </el-form-item>
                <el-button type="primary" class="w-full" @click="handleRegister" :loading="loading">Đăng ký</el-button>
            </el-form>
            <p class="my-3 text-sm">Đã có tài khoản?
                <router-link to="/login">
                    <span class="font-bold text-blue-500 underline">Đăng nhập ngay</span>
                </router-link>
            </p>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import router from '@/router';
import { register } from '@/api/auth';
import { ElMessage } from 'element-plus';

const form = ref({
    name: '',
    email: '',
    password: '',
    dayOfBirth: null,
    gender: 1,
    address: '',
})
const formRef = ref(null);
const loading = ref(false);
const formRules = {
    name: [
        { required: true, message: 'Vui lòng nhập tên', trigger: 'blur' },
    ],
    email: [
        { required: true, message: 'Vui lòng nhập email', trigger: 'blur' },
        { type: 'email', message: 'Email không hợp lệ', trigger: ['blur', 'change'] }
    ],
    password: [
        { required: true, message: 'Vui lòng nhập mật khẩu', trigger: 'blur' },
    ],
    dayOfBirth: [
        { type: 'date', required: true, message: 'Vui lòng chọn ngày sinh', trigger: 'change' }
    ],
    address: [
        { required: true, message: 'Vui lòng nhập địa chỉ', trigger: 'blur' },
    ],

};

// ---------------- Methods ----------------
const handleRegister = () => {
    formRef.value.validate((valid) => {
        if (valid) {
            loading.value = true;
            register(form.value).then(() => {
                ElMessage.success('Đăng ký thành công! Vui lòng đăng nhập.');
                router.push({ name: 'login' });
            }).finally(() => {
                loading.value = false;
            });
        }
    });

};

</script>