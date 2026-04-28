<template>
  <div class="admin-layout">
    <AdminSidebar />

    <main class="admin-main">
      <div class="container-fluid p-4">
        <AdminTopbar title="Quản lý phòng" @logout="logout" />

        <div class="mt-4">
          <PhongPageHeader @add-new="openAddForm" />
        </div>

        <div class="row g-4 mt-1 align-items-start">
          <div class="col-xl-8">
            <PhongTable
              :items="filteredPhong"
              :loading="loading"
              :keyword="keyword"
              :filterTrangThai="filterTrangThai"
              @update:keyword="keyword = $event"
              @update:filterTrangThai="filterTrangThai = $event"
              @edit="openEditForm"
              @delete="deletePhong"
            />
          </div>

          <div class="col-xl-4">
            <PhongFormPanel
              :form="form"
              :isEdit="isEdit"
              :message="message"
              @update:form="form = $event"
              @save="savePhong"
              @reset="resetForm"
            />
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script>
import axios from "axios";
import AdminSidebar from "../components/AdminSidebar.vue";
import AdminTopbar from "../components/AdminTopbar.vue";
import PhongPageHeader from "../components/PhongPageHeader.vue";
import PhongTable from "../components/PhongTable.vue";
import PhongFormPanel from "../components/PhongFormPanel.vue";

export default {
  name: "PhongListView",
  components: {
    AdminSidebar,
    AdminTopbar,
    PhongPageHeader,
    PhongTable,
    PhongFormPanel,
  },
  data() {
    return {
      danhSachPhong: [],
      loading: false,
      keyword: "",
      filterTrangThai: "tat_ca",
      isEdit: false,
      editId: null,
      message: "",
      form: {
        ten_phong: "",
        loai_phong: "Phòng thường",
        gia_phong: "",
        suc_chua: "",
        so_nguoi_hien_tai: "",
        tien_nuoc_co_dinh: "",
        trang_thai: "trong",
      },
    };
  },
  computed: {
    filteredPhong() {
      let data = [...this.danhSachPhong];

      if (this.keyword.trim()) {
        const k = this.keyword.toLowerCase().trim();
        data = data.filter((p) =>
          String(p.ten_phong).toLowerCase().includes(k),
        );
      }

      if (this.filterTrangThai !== "tat_ca") {
        data = data.filter((p) => p.trang_thai === this.filterTrangThai);
      }

      return data;
    },
  },
  methods: {
    async fetchPhong() {
      this.loading = true;
      this.message = "";

      try {
        const response = await axios.get("http://localhost:3000/api/phong");
        this.danhSachPhong = response.data;
      } catch (error) {
        this.message = "Lỗi tải danh sách phòng";
      } finally {
        this.loading = false;
      }
    },
    openAddForm() {
      this.resetForm();
    },
    openEditForm(phong) {
      this.isEdit = true;
      this.editId = phong.ma_phong;
      this.message = "";
      this.form = {
        ten_phong: phong.ten_phong,
        loai_phong: phong.loai_phong,
        gia_phong: phong.gia_phong,
        suc_chua: phong.suc_chua,
        so_nguoi_hien_tai: phong.so_nguoi_hien_tai,
        tien_nuoc_co_dinh: phong.tien_nuoc_co_dinh,
        trang_thai: phong.trang_thai,
      };
    },
    resetForm() {
      this.isEdit = false;
      this.editId = null;
      this.message = "";
      this.form = {
        ten_phong: "",
        loai_phong: "Phòng thường",
        gia_phong: "",
        suc_chua: "",
        so_nguoi_hien_tai: "",
        tien_nuoc_co_dinh: "",
        trang_thai: "trong",
      };
    },
    async savePhong() {
      try {
        if (this.isEdit) {
          await axios.put(
            `http://localhost:3000/api/phong/${this.editId}`,
            this.form,
          );
          this.message = "Cập nhật phòng thành công";
        } else {
          await axios.post("http://localhost:3000/api/phong", this.form);
          this.message = "Thêm phòng thành công";
        }

        await this.fetchPhong();
        this.resetForm();
      } catch (error) {
        this.message = "Lỗi lưu dữ liệu phòng";
      }
    },
    async deletePhong(id) {
      const confirmDelete = confirm("Bạn có chắc muốn xóa phòng này không?");
      if (!confirmDelete) return;

      try {
        await axios.delete(`http://localhost:3000/api/phong/${id}`);
        this.message = "Xóa phòng thành công";
        await this.fetchPhong();
      } catch (error) {
        this.message = "Lỗi xóa phòng";
      }
    },
    logout() {
      localStorage.removeItem("user");
      this.$router.push("/login");
    },
  },
  mounted() {
    this.fetchPhong();
  },
};
</script>

<style scoped>
.admin-layout {
  min-height: 100vh;
  display: flex;
  background: #f8fafc;
}

.admin-main {
  flex: 1;
  min-width: 0;
}

@media (max-width: 991px) {
  .admin-layout {
    flex-direction: column;
  }
}
</style>
