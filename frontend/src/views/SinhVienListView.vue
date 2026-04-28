<template>
  <div class="admin-layout">
    <AdminSidebar />

    <main class="admin-main">
      <div class="container-fluid p-4">
        <AdminTopbar title="Quản lý sinh viên" @logout="logout" />

        <div class="mt-4">
          <SinhVienPageHeader @add-new="openAddForm" />
        </div>

        <div class="row g-4 mt-1 align-items-start">
          <div class="col-xl-8">
            <SinhVienTable
              :items="filteredSinhVien"
              :loading="loading"
              :keyword="keyword"
              :filterGioiTinh="filterGioiTinh"
              @update:keyword="keyword = $event"
              @update:filterGioiTinh="filterGioiTinh = $event"
              @edit="openEditForm"
              @delete="deleteSinhVien"
            />
          </div>

          <div class="col-xl-4">
            <SinhVienFormPanel
              :form="form"
              :isEdit="isEdit"
              :message="message"
              :taiKhoanOptions="taiKhoanSinhVien"
              @update:form="form = $event"
              @save="saveSinhVien"
              @reset="resetForm"
            />
          </div>
        </div>

        <div class="row g-4 mt-1">
          <div class="col-lg-4">
            <SinhVienStatsMini
              :tongSinhVien="tongSinhVien"
              :soNam="soNam"
              :soNu="soNu"
            />
          </div>

          <div class="col-lg-4">
            <SinhVienDataTips />
          </div>

          <div class="col-lg-4">
            <SinhVienActionNote />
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
import SinhVienPageHeader from "../components/SinhVienPageHeader.vue";
import SinhVienTable from "../components/SinhVienTable.vue";
import SinhVienFormPanel from "../components/SinhVienFormPanel.vue";
import SinhVienStatsMini from "../components/SinhVienStatsMini.vue";
import SinhVienDataTips from "../components/SinhVienDataTips.vue";
import SinhVienActionNote from "../components/SinhVienActionNote.vue";

export default {
  name: "SinhVienListView",
  components: {
    AdminSidebar,
    AdminTopbar,
    SinhVienPageHeader,
    SinhVienTable,
    SinhVienFormPanel,
    SinhVienStatsMini,
    SinhVienDataTips,
    SinhVienActionNote,
  },
  data() {
    return {
      danhSachSinhVien: [],
      danhSachTaiKhoan: [],
      loading: false,
      keyword: "",
      filterGioiTinh: "tat_ca",
      isEdit: false,
      editId: null,
      message: "",
      form: {
        ho_ten: "",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        so_dien_thoai: "",
        cccd: "",
        truong: "",
        ma_tai_khoan: "",
      },
    };
  },
  computed: {
    filteredSinhVien() {
      let data = [...this.danhSachSinhVien];

      if (this.keyword.trim()) {
        const k = this.keyword.toLowerCase().trim();
        data = data.filter((sv) => String(sv.ho_ten).toLowerCase().includes(k));
      }

      if (this.filterGioiTinh !== "tat_ca") {
        data = data.filter((sv) => sv.gioi_tinh === this.filterGioiTinh);
      }

      return data;
    },
    tongSinhVien() {
      return this.danhSachSinhVien.length;
    },
    soNam() {
      return this.danhSachSinhVien.filter((sv) => sv.gioi_tinh === "Nam")
        .length;
    },
    soNu() {
      return this.danhSachSinhVien.filter((sv) => sv.gioi_tinh === "Nữ").length;
    },
    taiKhoanSinhVien() {
      return this.danhSachTaiKhoan.filter((tk) => tk.vai_tro === "sinhvien");
    },
  },
  methods: {
    async fetchSinhVien() {
      try {
        const response = await axios.get("http://localhost:3000/api/sinhvien");
        this.danhSachSinhVien = response.data;
      } catch (error) {
        this.message = "Lỗi tải danh sách sinh viên";
      }
    },
    async fetchTaiKhoan() {
      try {
        const response = await axios.get("http://localhost:3000/api/taikhoan");
        this.danhSachTaiKhoan = response.data;
      } catch (error) {
        this.message = "Lỗi tải danh sách tài khoản";
      }
    },
    async loadData() {
      this.loading = true;
      this.message = "";

      await Promise.all([this.fetchSinhVien(), this.fetchTaiKhoan()]);

      this.loading = false;
    },
    openAddForm() {
      this.resetForm();
    },
    openEditForm(sv) {
      this.isEdit = true;
      this.editId = sv.ma_sinh_vien;
      this.message = "";
      this.form = {
        ho_ten: sv.ho_ten,
        gioi_tinh: sv.gioi_tinh,
        ngay_sinh: sv.ngay_sinh ? String(sv.ngay_sinh).slice(0, 10) : "",
        so_dien_thoai: sv.so_dien_thoai,
        cccd: sv.cccd,
        truong: sv.truong,
        ma_tai_khoan: sv.ma_tai_khoan || "",
      };
    },
    resetForm() {
      this.isEdit = false;
      this.editId = null;
      this.message = "";
      this.form = {
        ho_ten: "",
        gioi_tinh: "Nam",
        ngay_sinh: "",
        so_dien_thoai: "",
        cccd: "",
        truong: "",
        ma_tai_khoan: "",
      };
    },
    async saveSinhVien() {
      try {
        const payload = {
          ...this.form,
          ma_tai_khoan: Number(this.form.ma_tai_khoan),
        };

        if (this.isEdit) {
          await axios.put(
            `http://localhost:3000/api/sinhvien/${this.editId}`,
            payload,
          );
          this.message = "Cập nhật sinh viên thành công";
        } else {
          await axios.post("http://localhost:3000/api/sinhvien", payload);
          this.message = "Thêm sinh viên thành công";
        }

        await this.loadData();
        this.resetForm();
      } catch (error) {
        if (error.response?.data?.message) {
          this.message = error.response.data.message;
        } else {
          this.message = "Lỗi lưu dữ liệu sinh viên";
        }
      }
    },
    async deleteSinhVien(id) {
      const confirmDelete = confirm(
        "Bạn có chắc muốn xóa sinh viên này không?",
      );
      if (!confirmDelete) return;

      try {
        await axios.delete(`http://localhost:3000/api/sinhvien/${id}`);
        this.message = "Xóa sinh viên thành công";
        await this.loadData();
      } catch (error) {
        this.message = "Lỗi xóa sinh viên";
      }
    },
    logout() {
      localStorage.removeItem("user");
      this.$router.push("/login");
    },
  },
  mounted() {
    this.loadData();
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
