<template>
  <div class="page-shell detail-page py-4">
    <div class="container">
      <div class="top-bar mb-4">
        <router-link
          to="/"
          class="btn btn-outline-secondary rounded-pill px-4 back-btn"
        >
          <i class="bi bi-arrow-left me-2"></i>
          Quay lại trang chủ
        </router-link>

        <div class="student-chip">
          <i class="bi bi-mortarboard-fill me-2"></i>
          Không gian phù hợp cho sinh viên
        </div>
      </div>

      <div v-if="loading" class="empty-state">
        <div class="spinner-border text-primary" role="status"></div>
        <p class="mt-3 mb-0 text-muted">Đang tải thông tin phòng...</p>
      </div>

      <div v-else-if="message" class="alert alert-danger shadow-sm">
        {{ message }}
      </div>

      <div v-else-if="phong" class="row g-4 align-items-start">
        <!-- Cột ảnh -->
        <div class="col-lg-7">
          <div class="soft-card gallery-card p-3">
            <div class="gallery-main position-relative">
              <img :src="currentImage" class="main-image" alt="Ảnh phòng" />

              <button class="nav-btn prev-btn" @click="prevImage">
                <i class="bi bi-chevron-left"></i>
              </button>

              <button class="nav-btn next-btn" @click="nextImage">
                <i class="bi bi-chevron-right"></i>
              </button>

              <div class="image-counter">
                {{ currentIndex + 1 }} / {{ roomGallery.length }}
              </div>
            </div>

            <div class="thumb-list mt-3">
              <button
                v-for="(image, index) in roomGallery"
                :key="image"
                class="thumb-btn"
                :class="{ active: currentIndex === index }"
                @click="setCurrentImage(index)"
              >
                <img
                  :src="image"
                  class="thumb-image"
                  :alt="`Ảnh ${index + 1}`"
                />
              </button>
            </div>
          </div>

          <div class="soft-card p-4 mt-4">
            <div class="section-mini-title mb-3">
              <i class="bi bi-stars me-2"></i>
              Điểm nổi bật của phòng
            </div>

            <div class="row g-3">
              <div class="col-md-4">
                <div class="feature-box h-100">
                  <div class="feature-icon icon-blue">
                    <i class="bi bi-wifi"></i>
                  </div>
                  <h6 class="fw-bold mt-3 mb-2">Không gian tiện nghi</h6>
                  <p class="text-muted mb-0">
                    Phù hợp học tập, nghỉ ngơi và sinh hoạt hằng ngày cho sinh
                    viên.
                  </p>
                </div>
              </div>

              <div class="col-md-4">
                <div class="feature-box h-100">
                  <div class="feature-icon icon-green">
                    <i class="bi bi-lightbulb-fill"></i>
                  </div>
                  <h6 class="fw-bold mt-3 mb-2">Thiết kế gọn gàng</h6>
                  <p class="text-muted mb-0">
                    Bố cục phòng thoáng, dễ sắp xếp đồ dùng cá nhân và góc học
                    tập.
                  </p>
                </div>
              </div>

              <div class="col-md-4">
                <div class="feature-box h-100">
                  <div class="feature-icon icon-orange">
                    <i class="bi bi-shield-check"></i>
                  </div>
                  <h6 class="fw-bold mt-3 mb-2">Phù hợp thuê lâu dài</h6>
                  <p class="text-muted mb-0">
                    Môi trường ổn định, phù hợp với sinh viên cần chỗ ở dài hạn.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Cột thông tin -->
        <div class="col-lg-5">
          <div class="soft-card p-4 sticky-box info-card">
            <div
              class="d-flex justify-content-between align-items-start gap-3 mb-3"
            >
              <div>
                <h2 class="fw-bold mb-1">{{ phong.ten_phong }}</h2>
                <p class="text-muted mb-0">{{ phong.loai_phong }}</p>
              </div>

              <span class="badge rounded-pill px-3 py-2" :class="badgeClass">
                {{ trangThaiText }}
              </span>
            </div>

            <div class="detail-list mt-4">
              <div class="detail-row">
                <span>Giá phòng</span>
                <strong>{{ formatCurrency(phong.gia_phong) }}</strong>
              </div>
              <div class="detail-row">
                <span>Sức chứa</span>
                <strong>{{ phong.suc_chua }} người</strong>
              </div>
              <div class="detail-row">
                <span>Số người hiện tại</span>
                <strong>{{ phong.so_nguoi_hien_tai }} người</strong>
              </div>
              <div class="detail-row">
                <span>Tiền nước cố định</span>
                <strong>{{ formatCurrency(phong.tien_nuoc_co_dinh) }}</strong>
              </div>
              <div class="detail-row">
                <span>Trạng thái</span>
                <strong>{{ trangThaiText }}</strong>
              </div>
            </div>

            <div class="mt-4 pt-4 border-top">
              <h5 class="fw-bold mb-3">Mô tả phòng</h5>
              <p class="text-muted mb-0">
                Phòng được thiết kế phù hợp cho sinh viên thuê ở, không gian gọn
                gàng, thoáng mát, thuận tiện sinh hoạt và học tập. Hình ảnh hiển
                thị mang tính minh họa theo loại phòng trong hệ thống.
              </p>
            </div>

            <div class="soft-note mt-4">
              <div class="note-icon">
                <i class="bi bi-book-half"></i>
              </div>
              <div>
                <h6 class="fw-bold mb-1">Gợi ý cho sinh viên</h6>
                <p class="mb-0 text-muted">
                  Nên ưu tiên phòng có sức chứa phù hợp để đảm bảo không gian
                  học tập và nghỉ ngơi.
                </p>
              </div>
            </div>

            <div class="mt-4">
              <button class="btn btn-primary w-100 btn-lg rounded-pill">
                <i class="bi bi-telephone-fill me-2"></i>
                <a
                  href="https://www.facebook.com/tran.le.nguyen.454322"
                  id="facebook"
                  >Liên hệ xem phòng</a
                >
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Khối phụ cuối trang -->
      <div v-if="phong" class="soft-card p-4 mt-4 bottom-note">
        <div class="row g-4 align-items-center">
          <div class="col-lg-8">
            <h4 class="fw-bold mb-2">
              Thông tin tham khảo dành cho người thuê
            </h4>
            <p class="text-muted mb-0">
              Trang này giúp khách xem trước hình ảnh, tình trạng và thông tin
              chính của phòng. Khi đăng nhập hệ thống, admin có thể quản lý
              phòng, hợp đồng và hóa đơn; sinh viên có thể theo dõi thông tin
              thuê trọ và thanh toán.
            </p>
          </div>
          <div class="col-lg-4 text-lg-end">
            <router-link
              to="/login"
              class="btn btn-outline-primary rounded-pill px-4"
            >
              <i class="bi bi-person-circle me-2"></i>
              Đăng nhập để sử dụng đầy đủ
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import { getRoomGallery } from "../utils/roomImages";

export default {
  name: "RoomDetailView",
  data() {
    return {
      phong: null,
      loading: false,
      message: "",
      currentIndex: 0,
    };
  },
  computed: {
    roomGallery() {
      if (!this.phong) return [];
      return getRoomGallery(this.phong);
    },
    currentImage() {
      if (!this.roomGallery.length) return "";
      return this.roomGallery[this.currentIndex];
    },
    badgeClass() {
      if (!this.phong) return "text-bg-secondary";
      if (this.phong.trang_thai === "trong") return "text-bg-success";
      if (this.phong.trang_thai === "con_cho") return "text-bg-warning";
      return "text-bg-danger";
    },
    trangThaiText() {
      if (!this.phong) return "";
      if (this.phong.trang_thai === "trong") return "Phòng trống";
      if (this.phong.trang_thai === "con_cho") return "Còn chỗ";
      return "Đã đầy";
    },
  },
  methods: {
    formatCurrency(value) {
      return Number(value).toLocaleString("vi-VN") + " VNĐ";
    },
    setCurrentImage(index) {
      this.currentIndex = index;
    },
    nextImage() {
      if (!this.roomGallery.length) return;
      this.currentIndex = (this.currentIndex + 1) % this.roomGallery.length;
    },
    prevImage() {
      if (!this.roomGallery.length) return;
      this.currentIndex =
        (this.currentIndex - 1 + this.roomGallery.length) %
        this.roomGallery.length;
    },
    async fetchPhongDetail() {
      this.loading = true;
      this.message = "";

      try {
        const id = this.$route.params.id;
        const response = await axios.get(
          `http://localhost:3000/api/phong/${id}`,
        );
        this.phong = response.data;
        this.currentIndex = 0;
      } catch (error) {
        if (error.response) {
          this.message =
            error.response.data.message || "Không lấy được thông tin phòng";
        } else {
          this.message = "Không kết nối được đến server";
        }
      } finally {
        this.loading = false;
      }
    },
  },
  mounted() {
    this.fetchPhongDetail();
  },
};
</script>

<style scoped>
.detail-page {
  min-height: 100vh;
}

.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.back-btn {
  background: rgba(255, 255, 255, 0.8);
}

.student-chip {
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid #dbeafe;
  color: #1d4ed8;
  padding: 10px 16px;
  border-radius: 999px;
  font-weight: 600;
}

.gallery-card {
  overflow: hidden;
}

.gallery-main {
  position: relative;
  border-radius: 24px;
  overflow: hidden;
}

.main-image {
  width: 100%;
  height: 500px;
  object-fit: cover;
  display: block;
}

.nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 46px;
  height: 46px;
  border: none;
  border-radius: 50%;
  background: rgba(15, 23, 42, 0.45);
  color: white;
  font-size: 1.2rem;
  z-index: 2;
  transition: all 0.2s ease;
}

.nav-btn:hover {
  background: rgba(15, 23, 42, 0.68);
}

.prev-btn {
  left: 16px;
}

.next-btn {
  right: 16px;
}

.image-counter {
  position: absolute;
  bottom: 16px;
  right: 16px;
  background: rgba(15, 23, 42, 0.65);
  color: white;
  padding: 8px 14px;
  border-radius: 999px;
  font-size: 0.9rem;
  font-weight: 600;
}

.thumb-list {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.thumb-btn {
  border: 2px solid transparent;
  padding: 0;
  border-radius: 14px;
  overflow: hidden;
  background: transparent;
  transition: all 0.2s ease;
}

.thumb-btn.active {
  border-color: #2563eb;
  box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.12);
}

.thumb-image {
  width: 110px;
  height: 80px;
  object-fit: cover;
  display: block;
}

.info-card {
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.98),
    rgba(248, 250, 252, 0.98)
  );
}

.detail-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  gap: 14px;
  color: #475569;
}

.detail-row strong {
  color: #111827;
}

.section-mini-title {
  font-weight: 700;
  color: #1e3a8a;
}

.feature-box {
  background: linear-gradient(180deg, #ffffff, #f8fafc);
  border: 1px solid #e5e7eb;
  border-radius: 18px;
  padding: 20px;
  box-shadow: 0 10px 25px rgba(15, 23, 42, 0.05);
}

.feature-icon {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 1.2rem;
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

.bottom-note {
  background:
    radial-gradient(
      circle at right top,
      rgba(37, 99, 235, 0.08),
      transparent 20%
    ),
    linear-gradient(180deg, #ffffff, #f8fafc);
}

.sticky-box {
  position: sticky;
  top: 90px;
}
#facebook {
  color: white;
}
@media (max-width: 991px) {
  .sticky-box {
    position: static;
  }

  .main-image {
    height: 320px;
  }

  .thumb-image {
    width: 90px;
    height: 70px;
  }
}
</style>
