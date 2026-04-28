<template>
  <div class="admin-layout">
    <AdminSidebar />

    <main class="admin-main">
      <div class="container-fluid p-4 p-lg-4">
        <AdminTopbar title="Tổng quan hệ thống" @logout="logout" />

        <!-- Hero dashboard -->
        <div class="hero-admin soft-card p-4 mt-4">
          <div class="row align-items-center g-4">
            <div class="col-lg-8">
              <span class="badge-soft">
                <i class="bi bi-lightning-charge-fill me-2"></i>
                Hệ thống quản lý thuê trọ
              </span>

              <h1 class="hero-title mt-3 mb-3">
                Dashboard quản trị hiện đại,
                <span class="gradient-text">dễ theo dõi và dễ mở rộng</span>
              </h1>

              <p class="text-muted mb-0 hero-desc">
                Theo dõi nhanh tình trạng phòng, quản lý dữ liệu cốt lõi và
                chuẩn bị mở rộng sang sinh viên, hợp đồng và hóa đơn ngay trên
                cùng một giao diện.
              </p>
            </div>

            <div class="col-lg-4">
              <div class="dashboard-highlight">
                <div class="highlight-badge">
                  <i class="bi bi-shield-check me-2"></i>
                  Bảng điều khiển admin
                </div>

                <h5 class="fw-bold mt-3 mb-2">Thông tin nhanh hôm nay</h5>
                <p class="mb-0 text-light-emphasis">
                  Dữ liệu phòng được cập nhật từ hệ thống backend, giúp admin
                  theo dõi ngay tình trạng vận hành hiện tại.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div v-if="loading" class="empty-state mt-4">
          <div class="spinner-border text-primary" role="status"></div>
          <p class="mt-3 mb-0 text-muted">Đang tải dữ liệu dashboard...</p>
        </div>

        <template v-else>
          <!-- Thống kê -->
          <div class="row g-4 mt-1">
            <AdminStatCard
              icon="bi bi-grid-1x2-fill"
              label="Tổng số phòng"
              :value="tongPhong"
              note="Toàn bộ phòng trong hệ thống"
              iconClass="icon-blue"
            />

            <AdminStatCard
              icon="bi bi-door-open-fill"
              label="Phòng trống"
              :value="soPhongTrong"
              note="Có thể cho thuê ngay"
              iconClass="icon-green"
            />

            <AdminStatCard
              icon="bi bi-people-fill"
              label="Phòng còn chỗ"
              :value="soPhongConCho"
              note="Có thể tiếp tục nhận thêm"
              iconClass="icon-orange"
            />

            <AdminStatCard
              icon="bi bi-lock-fill"
              label="Phòng đã đầy"
              :value="soPhongDay"
              note="Đã đủ sức chứa"
              iconClass="icon-red"
            />
          </div>

          <!-- Hàng 2 -->
          <div class="row g-4 mt-1">
            <div class="col-xl-4">
              <div class="soft-card p-4 h-100">
                <h4 class="fw-bold mb-3">Tình trạng vận hành</h4>

                <div class="status-block mb-4">
                  <div class="d-flex justify-content-between mb-2">
                    <span>Phòng trống</span>
                    <strong>{{ percentTrong }}%</strong>
                  </div>
                  <div class="progress modern-progress">
                    <div
                      class="progress-bar bg-success"
                      :style="{ width: percentTrong + '%' }"
                    ></div>
                  </div>
                </div>

                <div class="status-block mb-4">
                  <div class="d-flex justify-content-between mb-2">
                    <span>Phòng còn chỗ</span>
                    <strong>{{ percentConCho }}%</strong>
                  </div>
                  <div class="progress modern-progress">
                    <div
                      class="progress-bar bg-warning"
                      :style="{ width: percentConCho + '%' }"
                    ></div>
                  </div>
                </div>

                <div class="status-block">
                  <div class="d-flex justify-content-between mb-2">
                    <span>Phòng đã đầy</span>
                    <strong>{{ percentDay }}%</strong>
                  </div>
                  <div class="progress modern-progress">
                    <div
                      class="progress-bar bg-danger"
                      :style="{ width: percentDay + '%' }"
                    ></div>
                  </div>
                </div>

                <div class="soft-note mt-4">
                  <div class="note-icon">
                    <i class="bi bi-bar-chart-fill"></i>
                  </div>
                  <div>
                    <h6 class="fw-bold mb-1">Nhận xét nhanh</h6>
                    <p class="mb-0 text-muted">
                      {{ dashboardNhanXet }}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div class="col-xl-4">
              <div class="soft-card p-4 h-100">
                <h4 class="fw-bold mb-3">Phòng cần chú ý</h4>

                <div v-if="phongCanChuY.length === 0" class="text-muted">
                  Hiện tại chưa có phòng nào cần chú ý đặc biệt.
                </div>

                <div
                  v-for="phong in phongCanChuY"
                  :key="phong.ma_phong"
                  class="alert-card"
                >
                  <div
                    class="d-flex justify-content-between align-items-start gap-3"
                  >
                    <div>
                      <h6 class="fw-bold mb-1">{{ phong.ten_phong }}</h6>
                      <p class="mb-1 text-muted">{{ phong.loai_phong }}</p>
                      <small class="text-muted">
                        Đang ở {{ phong.so_nguoi_hien_tai }}/{{
                          phong.suc_chua
                        }}
                        người
                      </small>
                    </div>

                    <span
                      class="badge rounded-pill px-3 py-2"
                      :class="getBadgeClass(phong.trang_thai)"
                    >
                      {{ getTrangThaiText(phong.trang_thai) }}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div class="col-xl-4">
              <div class="soft-card p-4 h-100">
                <h4 class="fw-bold mb-3">Nhắc việc quản trị</h4>

                <div class="task-item">
                  <div class="task-icon icon-blue">
                    <i class="bi bi-house-add-fill"></i>
                  </div>
                  <div>
                    <h6 class="fw-bold mb-1">Rà soát phòng mới</h6>
                    <p class="text-muted mb-0">
                      Kiểm tra lại giá phòng, sức chứa và trạng thái trước khi
                      công khai.
                    </p>
                  </div>
                </div>

                <div class="task-item">
                  <div class="task-icon icon-orange">
                    <i class="bi bi-person-lines-fill"></i>
                  </div>
                  <div>
                    <h6 class="fw-bold mb-1">Đối chiếu sức chứa</h6>
                    <p class="text-muted mb-0">
                      Với các phòng gần đầy, nên kiểm tra lại hợp đồng để tránh
                      sai lệch.
                    </p>
                  </div>
                </div>

                <div class="task-item">
                  <div class="task-icon icon-green">
                    <i class="bi bi-receipt"></i>
                  </div>
                  <div>
                    <h6 class="fw-bold mb-1">Chuẩn bị tạo hóa đơn</h6>
                    <p class="text-muted mb-0">
                      Sau khi hoàn thiện module hóa đơn, admin có thể theo dõi
                      thanh toán tập trung.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Hàng 3 -->
          <div class="row g-4 mt-1 align-items-stretch">
            <div class="col-xl-8">
              <div class="soft-card p-4 h-100">
                <div
                  class="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2"
                >
                  <div>
                    <h4 class="fw-bold mb-1">Danh sách phòng gần đây</h4>
                    <p class="text-muted mb-0">
                      Xem nhanh thông tin một số phòng trong hệ thống.
                    </p>
                  </div>

                  <router-link
                    to="/phong"
                    class="btn btn-primary rounded-pill px-4"
                  >
                    Đi tới quản lý phòng
                  </router-link>
                </div>

                <div class="table-modern">
                  <table class="table align-middle">
                    <thead>
                      <tr>
                        <th>Mã</th>
                        <th>Tên phòng</th>
                        <th>Loại phòng</th>
                        <th>Sức chứa</th>
                        <th>Đang ở</th>
                        <th>Trạng thái</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="phong in phongHienThi" :key="phong.ma_phong">
                        <td>{{ phong.ma_phong }}</td>
                        <td class="fw-semibold">{{ phong.ten_phong }}</td>
                        <td>{{ phong.loai_phong }}</td>
                        <td>{{ phong.suc_chua }}</td>
                        <td>{{ phong.so_nguoi_hien_tai }}</td>
                        <td>
                          <span
                            class="badge rounded-pill px-3 py-2"
                            :class="getBadgeClass(phong.trang_thai)"
                          >
                            {{ getTrangThaiText(phong.trang_thai) }}
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <!-- Quick access accordion style -->
            <div class="col-xl-4">
              <div class="soft-card quick-panel-wrap p-4 h-100">
                <div
                  class="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2"
                >
                  <div>
                    <h4 class="fw-bold mb-1">Lối tắt quản lý</h4>
                    <p class="text-muted mb-0">
                      Bấm để mở từng module. Mở cái này thì cái kia tự đóng.
                    </p>
                  </div>

                  <span class="badge-soft">
                    <i class="bi bi-lightning-charge-fill me-1"></i>
                    Quick Access
                  </span>
                </div>

                <div class="quick-list">
                  <div
                    v-for="item in quickModules"
                    :key="item.key"
                    class="quick-item"
                    :class="{ active: activeQuickKey === item.key }"
                  >
                    <button
                      class="quick-toggle"
                      type="button"
                      @click="toggleQuick(item.key)"
                    >
                      <div class="quick-left">
                        <div class="quick-mini-icon" :class="item.iconClass">
                          <i :class="item.icon"></i>
                        </div>
                        <div>
                          <h6 class="quick-title mb-1">{{ item.title }}</h6>
                          <p class="quick-sub mb-0">{{ item.short }}</p>
                        </div>
                      </div>

                      <span class="quick-chevron">
                        <i
                          class="bi"
                          :class="
                            activeQuickKey === item.key
                              ? 'bi-chevron-up'
                              : 'bi-chevron-down'
                          "
                        ></i>
                      </span>
                    </button>

                    <transition name="fade-slide">
                      <div
                        v-if="activeQuickKey === item.key"
                        class="quick-body"
                      >
                        <p class="text-muted mb-3">
                          {{ item.description }}
                        </p>

                        <router-link
                          :to="item.to"
                          class="btn btn-primary rounded-pill px-4 quick-btn"
                        >
                          {{ item.buttonText }}
                        </router-link>
                      </div>
                    </transition>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </template>
      </div>
    </main>
  </div>
</template>

<script>
import axios from "axios";
import AdminSidebar from "../components/AdminSidebar.vue";
import AdminTopbar from "../components/AdminTopbar.vue";
import AdminStatCard from "../components/AdminStatCard.vue";

export default {
  name: "AdminDashboardView",
  components: {
    AdminSidebar,
    AdminTopbar,
    AdminStatCard,
  },
  data() {
    return {
      danhSachPhong: [],
      loading: false,
      activeQuickKey: "phong",
      quickModules: [
        {
          key: "phong",
          title: "Quản lý phòng",
          short: "Theo dõi phòng trọ",
          description:
            "Theo dõi, thêm, sửa và cập nhật trạng thái phòng trong hệ thống quản lý thuê trọ.",
          icon: "bi bi-door-open-fill",
          iconClass: "icon-blue",
          to: "/phong",
          buttonText: "Mở module phòng",
        },
        {
          key: "taikhoan",
          title: "Quản lý tài khoản",
          short: "Tạo tài khoản đăng nhập",
          description:
            "Tạo tài khoản cho admin và sinh viên, phục vụ đăng nhập và liên kết dữ liệu khóa ngoại.",
          icon: "bi bi-person-badge-fill",
          iconClass: "icon-red",
          to: "/taikhoan",
          buttonText: "Mở module tài khoản",
        },
        {
          key: "sinhvien",
          title: "Quản lý sinh viên",
          short: "Theo dõi hồ sơ sinh viên",
          description:
            "Quản lý thông tin sinh viên, liên kết tài khoản và chuẩn bị dữ liệu cho hợp đồng thuê.",
          icon: "bi bi-mortarboard-fill",
          iconClass: "icon-green",
          to: "/sinhvien",
          buttonText: "Mở module sinh viên",
        },
        {
          key: "hopdong",
          title: "Quản lý hợp đồng",
          short: "Kiểm soát hợp đồng thuê",
          description:
            "Lập và quản lý hợp đồng thuê phòng, thời gian hiệu lực và tiền cọc của sinh viên.",
          icon: "bi bi-file-earmark-text-fill",
          iconClass: "icon-orange",
          to: "/hopdong",
          buttonText: "Mở module hợp đồng",
        },
        {
          key: "hoadon",
          title: "Quản lý hóa đơn",
          short: "Theo dõi thanh toán",
          description:
            "Tạo hóa đơn, xác nhận thanh toán và theo dõi các khoản thu theo từng phòng trọ.",
          icon: "bi bi-receipt-cutoff",
          iconClass: "icon-blue",
          to: "/hoadon",
          buttonText: "Mở module hóa đơn",
        },
      ],
    };
  },
  computed: {
    tongPhong() {
      return this.danhSachPhong.length;
    },
    soPhongTrong() {
      return this.danhSachPhong.filter((p) => p.trang_thai === "trong").length;
    },
    soPhongConCho() {
      return this.danhSachPhong.filter((p) => p.trang_thai === "con_cho")
        .length;
    },
    soPhongDay() {
      return this.danhSachPhong.filter((p) => p.trang_thai === "day").length;
    },
    phongHienThi() {
      return this.danhSachPhong.slice(0, 6);
    },
    phongCanChuY() {
      return this.danhSachPhong
        .filter(
          (p) =>
            p.trang_thai === "day" ||
            Number(p.so_nguoi_hien_tai) >= Number(p.suc_chua) - 1,
        )
        .slice(0, 4);
    },
    percentTrong() {
      if (!this.tongPhong) return 0;
      return Math.round((this.soPhongTrong / this.tongPhong) * 100);
    },
    percentConCho() {
      if (!this.tongPhong) return 0;
      return Math.round((this.soPhongConCho / this.tongPhong) * 100);
    },
    percentDay() {
      if (!this.tongPhong) return 0;
      return Math.round((this.soPhongDay / this.tongPhong) * 100);
    },
    dashboardNhanXet() {
      if (this.soPhongDay > this.soPhongTrong) {
        return "Số phòng đã đầy đang nhiều hơn số phòng trống, nên cân nhắc theo dõi sát tình trạng còn chỗ.";
      }

      if (this.soPhongTrong > 0) {
        return "Hệ thống hiện còn phòng trống, thuận lợi cho việc tiếp nhận người thuê mới.";
      }

      return "Dữ liệu phòng đang ổn định, có thể tiếp tục mở rộng các module quản lý khác.";
    },
  },
  methods: {
    async fetchPhong() {
      this.loading = true;
      try {
        const response = await axios.get("http://localhost:3000/api/phong");
        this.danhSachPhong = response.data;
      } catch (error) {
        console.error("Lỗi tải dữ liệu phòng:", error);
      } finally {
        this.loading = false;
      }
    },
    getBadgeClass(trangThai) {
      if (trangThai === "trong") return "text-bg-success";
      if (trangThai === "con_cho") return "text-bg-warning";
      return "text-bg-danger";
    },
    getTrangThaiText(trangThai) {
      if (trangThai === "trong") return "Phòng trống";
      if (trangThai === "con_cho") return "Còn chỗ";
      return "Đã đầy";
    },
    toggleQuick(key) {
      this.activeQuickKey = this.activeQuickKey === key ? null : key;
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

.hero-admin {
  background:
    radial-gradient(
      circle at top right,
      rgba(37, 99, 235, 0.1),
      transparent 20%
    ),
    linear-gradient(180deg, #ffffff, #f8fbff);
}

.hero-title {
  font-size: 2.2rem;
  line-height: 1.25;
  font-weight: 800;
  color: #111827;
}

.hero-desc {
  max-width: 760px;
}

.dashboard-highlight {
  background: linear-gradient(135deg, #0f172a, #1e293b);
  color: white;
  border-radius: 22px;
  padding: 24px;
  box-shadow: 0 14px 36px rgba(15, 23, 42, 0.2);
}

.highlight-badge {
  display: inline-block;
  background: rgba(96, 165, 250, 0.14);
  color: #93c5fd;
  padding: 8px 14px;
  border-radius: 999px;
  font-weight: 600;
}

.status-block span {
  color: #475569;
  font-weight: 500;
}

.modern-progress {
  height: 12px;
  border-radius: 999px;
  background: #e5e7eb;
  overflow: hidden;
}

.alert-card {
  border: 1px solid #e5e7eb;
  border-radius: 18px;
  padding: 16px;
  background: linear-gradient(180deg, #ffffff, #f8fafc);
  margin-bottom: 14px;
}

.alert-card:last-child {
  margin-bottom: 0;
}

.task-item {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  padding: 14px 0;
  border-bottom: 1px solid #eef2f7;
}

.task-item:last-child {
  border-bottom: none;
}

.task-icon {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: white;
  flex-shrink: 0;
}

.icon-blue {
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
}

.icon-green {
  background: linear-gradient(135deg, #16a34a, #15803d);
}

.icon-orange {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.icon-red {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.soft-note {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  padding: 16px;
  border-radius: 18px;
  background: #eff6ff;
  border: 1px solid #dbeafe;
}

.note-icon {
  width: 46px;
  height: 46px;
  border-radius: 14px;
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  color: white;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
  flex-shrink: 0;
}

.quick-panel-wrap {
  height: 100%;
}

.quick-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.quick-item {
  border: 1px solid #e5e7eb;
  border-radius: 18px;
  background: linear-gradient(180deg, #ffffff, #f8fafc);
  overflow: hidden;
  transition: all 0.25s ease;
}

.quick-item.active {
  box-shadow: 0 14px 30px rgba(15, 23, 42, 0.08);
  border-color: #dbeafe;
}

.quick-toggle {
  width: 100%;
  border: none;
  background: transparent;
  padding: 16px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  text-align: left;
}

.quick-left {
  display: flex;
  align-items: center;
  gap: 14px;
}

.quick-mini-icon {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.1rem;
  flex-shrink: 0;
}

.quick-title {
  font-size: 1rem;
  color: #0f172a;
}

.quick-sub {
  color: #64748b;
  font-size: 0.92rem;
}

.quick-chevron {
  width: 34px;
  height: 34px;
  border-radius: 12px;
  background: #f8fafc;
  border: 1px solid #e5e7eb;
  color: #64748b;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.quick-body {
  padding: 0 18px 18px 18px;
}

.quick-btn {
  min-height: 42px;
}

.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.22s ease;
}

.fade-slide-enter-from,
.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (max-width: 991px) {
  .admin-layout {
    flex-direction: column;
  }

  .hero-title {
    font-size: 1.7rem;
  }
}
</style>
