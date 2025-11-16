<template>
    <el-dialog title="Xuất danh sách sách" v-model="dialogVisible">
        <div class="my-5">
            <p class="text-lg">Bạn muốn xuất danh sách sách theo bộ lọc hay xuất tất cả sách?</p>
        </div>


        <template #footer>
            <el-button @click="dialogVisible = false">Hủy</el-button>
            <el-button type="primary" @click="handleExportExcel('0')">Xuất theo bộ lọc</el-button>
            <el-button type="success" @click="handleExportExcel('1')">Xuất tất cả</el-button>
        </template>
    </el-dialog>
</template>


<script setup>
import { ref, defineExpose } from 'vue';
import { exportExcel } from '@/api/book.js';

const dialogVisible = ref(false);
const queryParams = ref({});


// -------------------- Methods --------------------
const showDialog = (query) => {
    dialogVisible.value = true;
    queryParams.value = query;    
};

const handleExportExcel = (isGetAll) => {
    exportExcel({ ...queryParams.value, isGetAll }).then((res) => {
        const url = window.URL.createObjectURL(new Blob([res]));
        const link = document.createElement('a');
        link.href = url;
        const now = new Date();
        const pad = (n) => String(n).padStart(2, '0');
        const timestamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}_${pad(now.getHours())}-${pad(now.getMinutes())}-${pad(now.getSeconds())}`;

        link.setAttribute('download', `danh_sach_sach_${timestamp}.xlsx`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }).finally(() => {
        dialogVisible.value = false;
    });
}




defineExpose({
    showDialog
});

</script>