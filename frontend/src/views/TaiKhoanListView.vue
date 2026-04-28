<template>
  <div class="admin-layout">
    <AdminSidebar />

    <main class="admin-main">
      <div class="container-fluid p-4">
        <AdminTopbar title="Quản lý tài khoản" @logout="logout" />

        <div class="mt-4">
          <TaiKhoanPageHeader @add-new="openAddForm" />
        </div>

        <div class="row g-4 mt-1 align-items-start">
          <div class="col-xl-8">
            <TaiKhoanTable
              :items="filteredTaiKhoan"
              :loading="loading"
              :keyword="keyword"
              :filterVaiTro="filterVaiTro"
              @update:keyword="keyword = $event"
              @update:filterVaiTro="filterVaiTro = $event"
              @edit="openEditForm"
              @reset-password="resetPassword"
              @delete="deleteTaiKhoan"
            />
          </div>

          <div class="col-xl-4">
            <TaiKhoanFormPanel
              :form="form"
              :isEdit="isEdit"
              :message="message"
              @update:form="form = $event"
              @save="saveTaiKhoan"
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
import TaiKhoanPageHeader from "../components/TaiKhoanPageHeader.vue";
import TaiKhoanTable from "../components/TaiKhoanTable.vue";
import TaiKhoanFormPanel from "../components/TaiKhoanFormPanel.vue";

export default {
  name: "TaiKhoanListView",
  components: {
    AdminSidebar,
    AdminTopbar,
    TaiKhoanPageHeader,
    TaiKhoanTable,
    TaiKhoanFormPanel,
  },
  data() {
    return {
      danhSachTaiKhoan: [],
      loading: false,
      keyword: "",
      filterVaiTro: "tat_ca",
      isEdit: false,
      editId: null,
      message: "",
      form: {
        ten_dang_nhap: "",
        mat_khau: "",
        vai_tro: "sinhvien",
      },
    };
  },
  computed: {
    filteredTaiKhoan() {
      let data = [...this.danhSachTaiKhoan];

      if (this.keyword.trim()) {
        const k = this.keyword.toLowerCase().trim();
        data = data.filter((tk) =>
          String(tk.ten_dang_nhap || "")
            .toLowerCase()
            .includes(k),
        );
      }

      if (this.filterVaiTro !== "tat_ca") {
        data = data.filter((tk) => tk.vai_tro === this.filterVaiTro);
      }

      return data;
    },
  },
  methods: {
    async fetchTaiKhoan(keepMessage = false) {
      this.loading = true;
      if (!keepMessage) {
        this.message = "";
      }

      try {
        const response = await axios.get("http://localhost:3000/api/taikhoan");
        this.danhSachTaiKhoan = response.data || [];
      } catch (error) {
        this.message = "Lỗi tải danh sách tài khoản";
      } finally {
        this.loading = false;
      }
    },

    openAddForm() {
      this.resetForm();
    },

    openEditForm(tk) {
      this.isEdit = true;
      this.editId = tk.ma_tai_khoan;
      this.message = "";
      this.form = {
        ten_dang_nhap: tk.ten_dang_nhap,
        mat_khau: "",
        vai_tro: tk.vai_tro,
      };
    },

    resetForm() {
      this.isEdit = false;
      this.editId = null;
      this.message = "";
      this.form = {
        ten_dang_nhap: "",
        mat_khau: "",
        vai_tro: "sinhvien",
      };
    },

    async saveTaiKhoan() {
      this.message = "";

      if (!this.form.ten_dang_nhap || !this.form.vai_tro) {
        this.message = "Vui lòng nhập tên đăng nhập và vai trò";
        return;
      }

      if (!this.isEdit && !this.form.mat_khau) {
        this.message = "Vui lòng nhập mật khẩu";
        return;
      }

      try {
        if (this.isEdit) {
          await axios.put(`http://localhost:3000/api/taikhoan/${this.editId}`, {
            ten_dang_nhap: this.form.ten_dang_nhap,
            mat_khau: this.form.mat_khau,
            vai_tro: this.form.vai_tro,
          });

          await this.fetchTaiKhoan(true);

          this.isEdit = false;
          this.editId = null;
          this.form = {
            ten_dang_nhap: "",
            mat_khau: "",
            vai_tro: "sinhvien",
          };
          this.message = "Cập nhật tài khoản thành công";
        } else {
          await axios.post("http://localhost:3000/api/taikhoan", {
            ten_dang_nhap: this.form.ten_dang_nhap,
            mat_khau: this.form.mat_khau,
            vai_tro: this.form.vai_tro,
          });

          await this.fetchTaiKhoan(true);

          this.form = {
            ten_dang_nhap: "",
            mat_khau: "",
            vai_tro: "sinhvien",
          };
          this.message = "Thêm tài khoản thành công";
        }
      } catch (error) {
        if (error.response?.data?.message) {
          this.message = error.response.data.message;
        } else {
          this.message = "Lỗi lưu dữ liệu tài khoản";
        }
      }
    },

    async deleteTaiKhoan(id) {
      const confirmDelete = confirm(
        "Bạn có chắc muốn xóa tài khoản này không?",
      );
      if (!confirmDelete) return;

      try {
        await axios.delete(`http://localhost:3000/api/taikhoan/${id}`);
        await this.fetchTaiKhoan(true);
        this.message = "Xóa tài khoản thành công";
      } catch (error) {
        if (error.response?.data?.message) {
          this.message = error.response.data.message;
        } else {
          this.message = "Lỗi xóa tài khoản";
        }
      }
    },

    async resetPassword(id) {
      const confirmReset = confirm(
        "Bạn có chắc muốn reset mật khẩu tài khoản này về mặc định 123456 không?",
      );
      if (!confirmReset) return;

      try {
        const response = await axios.put(
          `http://localhost:3000/api/taikhoan/${id}/reset-password`,
        );
        await this.fetchTaiKhoan(true);
        this.message =
          response.data?.message || "Đã reset mật khẩu về mặc định 123456";
      } catch (error) {
        this.message =
          error.response?.data?.message || "Không thể reset mật khẩu";
      }
    },

    logout() {
      localStorage.removeItem("user");
      this.$router.push("/login");
    },
  },
  mounted() {
    this.fetchTaiKhoan();
  },
};
</script>

<style scoped>
.admin-layout {
  min-height: 100vh;
  display: flex;
  background:
    radial-gradient(
      circle at top left,
      rgba(37, 99, 235, 0.08),
      transparent 24%
    ),
    #f8fafc;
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
