<template>
  <div class="admin-layout">
    <AdminSidebar />

    <main class="admin-main">
      <div class="container-fluid p-4">
        <AdminTopbar title="Quản lý hóa đơn" @logout="logout" />

        <div class="mt-4">
          <HoaDonPageHeader @add-new="openAddForm" />
        </div>

        <div class="row g-4 mt-1 align-items-start">
          <div class="col-xl-8">
            <HoaDonTable
              :items="filteredHoaDon"
              :loading="loading"
              :keyword="keyword"
              :filterTrangThai="filterTrangThai"
              :filterNam="filterNam"
              @update:keyword="keyword = $event"
              @update:filterTrangThai="filterTrangThai = $event"
              @update:filterNam="filterNam = $event"
              @pay="xacNhanThanhToan"
              @delete="deleteHoaDon"
            />
          </div>

          <div class="col-xl-4">
            <HoaDonFormPanel
              :form="form"
              :message="message"
              @update:form="form = $event"
              @save="saveHoaDon"
              @reset="resetForm"
            />
          </div>
        </div>

        <div class="row g-4 mt-1">
          <div class="col-lg-4">
            <HoaDonStatsMini
              :tongHoaDon="tongHoaDon"
              :soDaThanhToan="soDaThanhToan"
              :soChuaThanhToan="soChuaThanhToan"
            />
          </div>

          <div class="col-lg-8">
            <HoaDonNoticeBoard />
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
import HoaDonPageHeader from "../components/HoaDonPageHeader.vue";
import HoaDonTable from "../components/HoaDonTable.vue";
import HoaDonFormPanel from "../components/HoaDonFormPanel.vue";
import HoaDonStatsMini from "../components/HoaDonStatsMini.vue";
import HoaDonNoticeBoard from "../components/HoaDonNoticeBoard.vue";

export default {
  name: "HoaDonListView",
  components: {
    AdminSidebar,
    AdminTopbar,
    HoaDonPageHeader,
    HoaDonTable,
    HoaDonFormPanel,
    HoaDonStatsMini,
    HoaDonNoticeBoard,
  },
  data() {
    return {
      danhSachHoaDon: [],
      loading: false,
      keyword: "",
      filterTrangThai: "tat_ca",
      filterNam: "",
      message: "",
      form: {
        ma_phong: "",
        thang: "",
        nam: "",
        so_dien_tieu_thu: "",
        don_gia_dien: "",
      },
    };
  },
  computed: {
    filteredHoaDon() {
      let data = [...this.danhSachHoaDon];

      if (this.keyword.trim()) {
        const k = this.keyword.toLowerCase().trim();
        data = data.filter((bill) => String(bill.ma_phong).includes(k));
      }

      if (this.filterTrangThai !== "tat_ca") {
        data = data.filter(
          (bill) => bill.trang_thai_thanh_toan === this.filterTrangThai,
        );
      }

      if (String(this.filterNam).trim()) {
        data = data.filter(
          (bill) => String(bill.nam) === String(this.filterNam).trim(),
        );
      }

      return data;
    },
    tongHoaDon() {
      return this.danhSachHoaDon.length;
    },
    soDaThanhToan() {
      return this.danhSachHoaDon.filter(
        (bill) => bill.trang_thai_thanh_toan === "da_thanh_toan",
      ).length;
    },
    soChuaThanhToan() {
      return this.danhSachHoaDon.filter(
        (bill) => bill.trang_thai_thanh_toan === "chua_thanh_toan",
      ).length;
    },
  },
  methods: {
    async fetchHoaDon() {
      this.loading = true;
      this.message = "";

      try {
        const response = await axios.get("http://localhost:3000/api/hoadon");
        this.danhSachHoaDon = response.data;
      } catch (error) {
        this.message = "Lỗi tải danh sách hóa đơn";
      } finally {
        this.loading = false;
      }
    },
    openAddForm() {
      this.resetForm();
    },
    resetForm() {
      this.message = "";
      this.form = {
        ma_phong: "",
        thang: "",
        nam: "",
        so_dien_tieu_thu: "",
        don_gia_dien: "",
      };
    },
    async saveHoaDon() {
      try {
        await axios.post("http://localhost:3000/api/hoadon", this.form);
        this.message = "Tạo hóa đơn thành công";
        await this.fetchHoaDon();
        this.resetForm();
      } catch (error) {
        if (error.response?.data?.message) {
          this.message = error.response.data.message;
        } else {
          this.message = "Lỗi tạo hóa đơn";
        }
      }
    },
    async xacNhanThanhToan(id) {
      try {
        await axios.put(`http://localhost:3000/api/hoadon/thanhtoan/${id}`);
        this.message = "Xác nhận thanh toán thành công";
        await this.fetchHoaDon();
      } catch (error) {
        this.message = "Lỗi xác nhận thanh toán";
      }
    },
    async deleteHoaDon(id) {
      const confirmDelete = confirm("Bạn có chắc muốn xóa hóa đơn này không?");
      if (!confirmDelete) return;

      try {
        await axios.delete(`http://localhost:3000/api/hoadon/${id}`);
        this.message = "Xóa hóa đơn thành công";
        await this.fetchHoaDon();
      } catch (error) {
        this.message = "Lỗi xóa hóa đơn";
      }
    },
    logout() {
      localStorage.removeItem("user");
      this.$router.push("/login");
    },
  },
  mounted() {
    this.fetchHoaDon();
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
