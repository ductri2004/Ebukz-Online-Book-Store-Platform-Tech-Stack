<template>
    <el-dialog title="Nhập danh sách sinh viên" v-model="dialogVisible" width="50%">
        <div class="my-5">
            <el-upload ref="uploadRef" class="upload-demo" drag :limit="1" :show-file-list="false"
                :on-change="handleGetSheets" :auto-upload="false">
                <i class="el-icon-upload"></i>
                <div class="el-upload__text">Kéo thả file vào đây hoặc nhấn để tải lên</div>
                <div class="el-upload__tip" slot="tip">Chỉ hỗ trợ file Excel (.xlsx, .xls)</div>
            </el-upload>
        </div>
        <div>
            <p class="font-bold">{{ selectedFile ? selectedFile.name : '' }}</p>
            <el-select v-model="selectedSheet">
                <el-option v-for="sheet in sheets" :key="sheet" :label="sheet" :value="sheet" />
            </el-select>
        </div>


        <el-button type="success" class="my-2" v-if="selectedSheet" @click="handleCheckExcel">Kiểm tra dữ
            liệu</el-button>

        <template #footer>
            <el-button @click="dialogVisible = false">Đóng</el-button>
            <el-button type="primary" :disabled="!fileVerified" :loading="loading" @click="handleImportExcel">Nhập</el-button>
        </template>
    </el-dialog>
</template>

<script setup>
import { ref, defineExpose, defineEmits, nextTick } from 'vue';
import { importExcel, verifyExcelData} from '@/api/book.js';
import { getExcelSheets } from '@/api/book.js';
import { ElMessage } from 'element-plus';

const dialogVisible = ref(false);
const sheets = ref([]);
const selectedSheet = ref(null);
const fileVerified = ref(false);
const selectedFile = ref(null);
const uploadRef = ref(null);
const loading = ref(false);
const emit = defineEmits(['on-success']);
// -------------------- Methods --------------------

const showDialog = () => {
    dialogVisible.value = true;
    sheets.value = [];
    selectedSheet.value = null;
    selectedFile.value = null;
    fileVerified.value = false;
    nextTick(() => {
        uploadRef.value.clearFiles();
    })
};

const handleGetSheets = (file) => {
    uploadRef.value.clearFiles();
    const formData = new FormData();
    selectedFile.value = file;
    formData.append('file', file.raw);    
    getExcelSheets(formData).then((res) => {
        sheets.value = res.sheets;
        if (res.sheets.length > 0) {
            selectedSheet.value = res.sheets[0];
        }
        ElMessage.success('Tải sheet thành công');
    });
};

const handleCheckExcel = () => {
    loading.value = true;
    const formData = new FormData();
    formData.append('file', selectedFile.value.raw);
    formData.append('sheet_name', selectedSheet.value);
    verifyExcelData(formData).then((res) => {
        if (res.valid) {
            fileVerified.value = true;
            ElMessage.success('Dữ liệu hợp lệ');
        }
    }).finally(() => {
        loading.value = false;
    });
};

const handleImportExcel = () => {
    const formData = new FormData();
    formData.append('file', selectedFile.value.raw);
    formData.append('sheet_name', selectedSheet.value);
    loading.value = true;
    importExcel(formData).then((res) => {
        ElMessage.success('Nhập dữ liệu thành công');
        dialogVisible.value = false;
        emit('on-success');
    }).finally(() => {
        loading.value = false;
    });
}

defineExpose({
    showDialog
});

</script>