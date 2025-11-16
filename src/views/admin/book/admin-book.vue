<template>
    <h1>Quản lý sách</h1>
    <div class="my-3">
        <el-button type="primary" @click="handleCreateOrEditBook(null)">Thêm mới sách</el-button>
        <el-input v-model="searchQuery" placeholder="Tìm kiếm sách..." style="width: 300px; margin-left: 20px;"
            @keyup.enter="getList">
            <template #append>
                <el-button @click="getList">
                    <i class="fa-solid fa-magnifying-glass"></i>
                </el-button>
            </template>
        </el-input>
        <el-select v-model="status" placeholder="Trạng thái" style="margin-left: 20px; width: 150px;" @change="getList">
            <el-option label="Tất cả" value="all"></el-option>
            <el-option label="Còn hàng" value="in_stock"></el-option>
            <el-option label="Hết hàng" value="out_of_stock"></el-option>
        </el-select>
        <el-button plain class="ml-2">
            <div class="text-blue-500">
                <i class="fa-solid fa-file-arrow-up"></i>
                <span class="ml-2" @click="handleImportExcel">Nhập Excel</span>
            </div>
        </el-button>
        <el-button plain>
            <div class="text-green-500">
                <i class="fa-solid fa-file-arrow-down"></i>
                <span class="ml-2" @click="handleExportExcel">Xuất Excel</span>
            </div>
        </el-button>
        <el-dropdown class="mx-2">
            <el-button>
                <i class="fa-solid fa-ellipsis"></i>
            </el-button>
            <template #dropdown>
                <el-dropdown-menu @click="handleDelete">
                    <el-dropdown-item><span class="text-red-500">Xóa</span></el-dropdown-item>

                </el-dropdown-menu>
            </template>
        </el-dropdown>
    </div>
    <div class="my-5">
        <el-table height="500" :data="books" style="width: 100%" @selection-change="handleSelectionChange" size="large" class="w-full"
            @row-click="(row) => { handleCreateOrEditBook(row) }">
            <el-table-column type="selection"></el-table-column>
            <el-table-column prop="MASACH" label="Mã sách" width="100" />
            <el-table-column prop="TENSACH" label="Tên sách">
                <template #default="{ row }">
                    <div class="flex items-center gap-3">
                        <img :src="row.URLSACH" alt="Ảnh sách" style="width: 50px; height: auto;" />
                        <span class="font-bold">{{ row.TENSACH }}</span>

                    </div>
                </template>
            </el-table-column>
            <el-table-column prop="GIATIEN" label="Giá tiền">
                <template #default="{ row }">
                    {{ $filters.money(row.GIATIEN) }}
                </template>
            </el-table-column>
            <el-table-column prop="MADANHMUC" label="Danh mục">
                <template #default="{ row }">
                    <span>
                        {{
                            categorys.find(category => category.MADANHMUC === row.MADANHMUC)
                                ? categorys.find(category => category.MADANHMUC === row.MADANHMUC).TENDANHMUC
                                : 'Chưa xác định'
                        }}
                    </span>
                </template>
            </el-table-column>
            <el-table-column prop="TRANGTHAI" label="Trạng thái">
                <template #default="{ row }">
                    <el-tag type="success" v-if="row.TRANGTHAI == 'in_stock'">Còn hàng</el-tag>
                    <el-tag type="danger" v-else>Hết hàng</el-tag>
                </template>
            </el-table-column>
            <el-table-column prop="SOLUONG" label="Số lượng" />
            <el-table-column prop="MOTA" label="Mô tả" />


        </el-table>
        <el-pagination style="margin-top: 20px; text-align: right;" background layout="prev, pager, next, sizes, total"
            :current-page="currentPage" :page-sizes="[5, 10, 20, 50]" :page-size="perPage" :total="total"
            @size-change="handleSizeChange" @current-change="handleCurrentChange" />
    </div>
    <DialogCreateOrEditBook ref="dialogCreateOrEditBook" @on-success="getList"></DialogCreateOrEditBook>
    <DialogExportBook ref="dialogExportBook"></DialogExportBook>
    <DialogImportBook ref="dialogImportBook" @on-success="getList"></DialogImportBook>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { listBook } from '@/api/book';
import DialogCreateOrEditBook from './dialog-create-or-edit-book.vue';
import DialogExportBook from './dialog-export-books.vue';
import DialogImportBook from './dialog-import-books.vue';
import { getCategory } from '@/api/category';
import { insertOrUpdateBook, deleteBook } from '@/api/book';
import { ElMessageBox, ElMessage } from 'element-plus';

const books = ref([]);

// Phân trang
const currentPage = ref(1);
const perPage = ref(10);
const total = ref(0);
const dialogCreateOrEditBook = ref(null);
const searchQuery = ref('');
const status = ref('all');
const dialogExportBook = ref(null);
const dialogImportBook = ref(null);
const categorys = ref([]);
const selectedBook = ref([]);
// --------- Methods -----------
const getList = () => {
    listBook({ per_page: perPage.value, page: currentPage.value, search: searchQuery.value, status: status.value }).then(res => {
        books.value = res.data;
        total.value = res.total;
        currentPage.value = res.current_page;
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

onMounted(() => {
    getCategory().then((res) => {
        categorys.value = res.data;

    });
});
const handleCreateOrEditBook = (book) => {
    dialogCreateOrEditBook.value.showDialog(book);
}

const handleExportExcel = () => {
    dialogExportBook.value.showDialog({
        search: searchQuery.value,
        status: status.value
    });
}
const handleDelete = () => {
    ElMessageBox.confirm('Xóa sách sẽ xóa các chi tiết đơn hàng liên quan?', 'Xác nhận xóa', {
        confirmButtonText: 'Xóa',
        cancelButtonText: 'Hủy',
        type: 'warning',
    }).then(() => {
        const selectedIds = selectedBook.value.map(book => book.MASACH);     
        console.log({ ids: selectedIds });
           
        deleteBook({ ids: selectedIds }).then(() => {
            ElMessage({
                message: 'Xóa sách thành công',
                type: 'success',
            });
            getList();
            dialogVisible.value = false;
        });
    })
}

const handleImportExcel = () => {
    dialogImportBook.value.showDialog();
}

const handleSelectionChange = (selection) => {
    selectedBook.value = selection;
}

onMounted(() => {
    getList();
});

</script>