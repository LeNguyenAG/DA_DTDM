<template>
  <div class="admin-layout">
    <AdminSidebar />

    <main class="admin-main">
      <div class="container-fluid p-4">
        <AdminTopbar title="Quản lý hợp đồng" @logout="logout" />

        <div class="mt-4">
          <HopDongPageHeader @add-new="openAddForm" />
        </div>

        <div class="row g-4 mt-1 align-items-start">
          <div class="col-xl-8">
            <HopDongTable
              :items="filteredHopDong"
              :loading="loading"
              :keyword="keyword"
              :filterTrangThai="filterTrangThai"
              @update:keyword="keyword = $event"
              @update:filterTrangThai="filterTrangThai = $event"
              @edit="openEditForm"
              @delete="deleteHopDong"
            />
          </div>

          <div class="col-xl-4">
            <HopDongFormPanel
              :form="form"
              :isEdit="isEdit"
              :message="message"
              @update:form="form = $event"
              @save="saveHopDong"
              @reset="resetForm"
            />
          </div>
        </div>

        <div class="row g-4 mt-1">
          <div class="col-lg-4">
            <HopDongStatsMini
              :tongHopDong="tongHopDong"
              :soConHieuLuc="soConHieuLuc"
              :soHetHieuLuc="soHetHieuLuc"
            />
          </div>

          <div class="col-lg-8">
            <HopDongNoticeBoard />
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
import HopDongPageHeader from "../components/HopDongPageHeader.vue";
import HopDongTable from "../components/HopDongTable.vue";
import HopDongFormPanel from "../components/HopDongFormPanel.vue";
import HopDongStatsMini from "../components/HopDongStatsMini.vue";
import HopDongNoticeBoard from "../components/HopDongNoticeBoard.vue";

function normalizeTrangThai(value) {
  const text = String(value || "")
    .trim()
    .toLowerCase();

  if (
    text === "con_hieu_luc" ||
    text === "còn hiệu lực" ||
    text === "con hieu luc" ||
    text === "dang_hieu_luc"
  ) {
    return "con_hieu_luc";
  }

  if (
    text === "het_hieu_luc" ||
    text === "hết hiệu lực" ||
    text === "het hieu luc" ||
    text === "khong_hieu_luc"
  ) {
    return "het_hieu_luc";
  }

  return text;
}

export default {
  name: "HopDongListView",
  components: {
    AdminSidebar,
    AdminTopbar,
    HopDongPageHeader,
    HopDongTable,
    HopDongFormPanel,
    HopDongStatsMini,
    HopDongNoticeBoard,
  },
  data() {
    return {
      danhSachHopDong: [],
      loading: false,
      keyword: "",
      filterTrangThai: "tat_ca",
      isEdit: false,
      editId: null,
      message: "",
      form: {
        ma_sinh_vien: "",
        ma_phong: "",
        ngay_bat_dau: "",
        ngay_ket_thuc: "",
        tien_coc: "",
        trang_thai: "con_hieu_luc",
      },
    };
  },
  computed: {
    filteredHopDong() {
      let data = [...this.danhSachHopDong];

      if (this.keyword.trim()) {
        const k = this.keyword.toLowerCase().trim();
        data = data.filter(
          (hd) =>
            String(hd.ma_sinh_vien || "").includes(k) ||
            String(hd.ma_phong || "").includes(k) ||
            String(hd.ma_hop_dong || "").includes(k),
        );
      }

      if (this.filterTrangThai !== "tat_ca") {
        data = data.filter(
          (hd) => normalizeTrangThai(hd.trang_thai) === this.filterTrangThai,
        );
      }

      return data;
    },
    tongHopDong() {
      return this.danhSachHopDong.length;
    },
    soConHieuLuc() {
      return this.danhSachHopDong.filter(
        (hd) => normalizeTrangThai(hd.trang_thai) === "con_hieu_luc",
      ).length;
    },
    soHetHieuLuc() {
      return this.danhSachHopDong.filter(
        (hd) => normalizeTrangThai(hd.trang_thai) === "het_hieu_luc",
      ).length;
    },
  },
  methods: {
    async fetchHopDong(keepMessage = false) {
      this.loading = true;
      if (!keepMessage) {
        this.message = "";
      }

      try {
        const response = await axios.get("http://localhost:3000/api/hopdong");
        this.danhSachHopDong = (response.data || []).map((item) => ({
          ...item,
          trang_thai: normalizeTrangThai(item.trang_thai),
        }));
      } catch (error) {
        this.message = "Lỗi tải danh sách hợp đồng";
      } finally {
        this.loading = false;
      }
    },

    openAddForm() {
      this.resetForm();
    },

    openEditForm(hd) {
      this.isEdit = true;
      this.editId = hd.ma_hop_dong;
      this.message = "";
      this.form = {
        ma_sinh_vien: String(hd.ma_sinh_vien || ""),
        ma_phong: String(hd.ma_phong || ""),
        ngay_bat_dau: hd.ngay_bat_dau
          ? String(hd.ngay_bat_dau).slice(0, 10)
          : "",
        ngay_ket_thuc: hd.ngay_ket_thuc
          ? String(hd.ngay_ket_thuc).slice(0, 10)
          : "",
        tien_coc: hd.tien_coc ?? "",
        trang_thai: normalizeTrangThai(hd.trang_thai),
      };
    },

    resetForm() {
      this.isEdit = false;
      this.editId = null;
      this.message = "";
      this.form = {
        ma_sinh_vien: "",
        ma_phong: "",
        ngay_bat_dau: "",
        ngay_ket_thuc: "",
        tien_coc: "",
        trang_thai: "con_hieu_luc",
      };
    },

    async saveHopDong() {
      this.message = "";

      if (
        !this.form.ma_sinh_vien ||
        !this.form.ma_phong ||
        !this.form.ngay_bat_dau ||
        !this.form.ngay_ket_thuc
      ) {
        this.message = "Vui lòng nhập đầy đủ thông tin hợp đồng";
        return;
      }

      if (
        new Date(this.form.ngay_ket_thuc) < new Date(this.form.ngay_bat_dau)
      ) {
        this.message = "Ngày kết thúc không được nhỏ hơn ngày bắt đầu";
        return;
      }

      const payload = {
        ma_sinh_vien: Number(this.form.ma_sinh_vien),
        ma_phong: Number(this.form.ma_phong),
        ngay_bat_dau: this.form.ngay_bat_dau,
        ngay_ket_thuc: this.form.ngay_ket_thuc,
        tien_coc: this.form.tien_coc === "" ? 0 : Number(this.form.tien_coc),
        trang_thai: normalizeTrangThai(this.form.trang_thai),
      };

      try {
        if (this.isEdit) {
          await axios.put(
            `http://localhost:3000/api/hopdong/${this.editId}`,
            payload,
          );
          await this.fetchHopDong(true);
          this.message = "Cập nhật hợp đồng thành công";
        } else {
          await axios.post("http://localhost:3000/api/hopdong", payload);
          await this.fetchHopDong(true);
          this.message = "Thêm hợp đồng thành công";
        }

        this.resetForm();
      } catch (error) {
        if (error.response?.data?.message) {
          this.message = error.response.data.message;
        } else {
          this.message = "Lỗi lưu dữ liệu hợp đồng";
        }
      }
    },

    async deleteHopDong(id) {
      const confirmDelete = confirm("Bạn có chắc muốn xóa hợp đồng này không?");
      if (!confirmDelete) return;

      try {
        await axios.delete(`http://localhost:3000/api/hopdong/${id}`);
        await this.fetchHopDong(true);
        this.message = "Xóa hợp đồng thành công";
      } catch (error) {
        this.message = error.response?.data?.message || "Lỗi xóa hợp đồng";
      }
    },

    logout() {
      localStorage.removeItem("user");
      this.$router.push("/login");
    },
  },
  mounted() {
    this.fetchHopDong();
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
