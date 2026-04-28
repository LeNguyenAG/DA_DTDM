<template>
  <div class="guest-room-detail-page">
    <div class="detail-topbar">
      <router-link to="/" class="brand-mini">
        <div class="brand-icon">
          <i class="bi bi-buildings-fill"></i>
        </div>

        <div>
          <h3>AGU Stay</h3>
          <p>Chi tiết phòng trọ sinh viên</p>
        </div>
      </router-link>

      <router-link to="/" class="btn-exit-home">
        <i class="bi bi-arrow-left-circle-fill me-2"></i>
        Thoát về trang chính
      </router-link>
    </div>

    <div class="detail-shell">
      <div v-if="loading" class="loading-box">
        <div class="spinner-border text-primary" role="status"></div>
        <p class="text-muted mt-3 mb-0">Đang tải chi tiết phòng...</p>
      </div>

      <template v-else-if="room">
        <RoomDetailHero :room="room" />

        <div class="main-detail-grid mt-4">
          <div class="gallery-col">
            <RoomDetailGallery :images="galleryImages" />
          </div>

          <div class="contact-col">
            <RoomDetailContactCard :room="room" />

            <div class="mini-guide-card mt-4">
              <div class="mini-guide-icon">
                <i class="bi bi-patch-check-fill"></i>
              </div>

              <div>
                <h4>Gợi ý xem phòng</h4>
                <p>
                  Kiểm tra ảnh, giá phòng, số người hiện tại và trạng thái trước
                  khi liên hệ để tránh mất thời gian.
                </p>
              </div>
            </div>

            <div class="mini-guide-card mini-guide-soft mt-3">
              <div class="mini-guide-icon">
                <i class="bi bi-calendar-heart-fill"></i>
              </div>

              <div>
                <h4>Đặt lịch nhanh</h4>
                <p>
                  Nếu phòng còn chỗ, bạn nên liên hệ sớm để giữ lịch xem phòng
                  phù hợp.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div class="mt-4">
          <RoomDetailInfoPanel :room="room" />
        </div>

        <div class="mt-4">
          <RoomDetailEquipmentPanel :room="room" />
        </div>

        <div class="mt-4">
          <SimilarRoomsSection :rooms="similarRooms" />
        </div>
      </template>

      <div v-else class="empty-box">
        <h3 class="fw-bold mb-2">Không tìm thấy phòng</h3>
        <p class="text-muted mb-4">
          Phòng bạn chọn có thể không còn tồn tại trong hệ thống.
        </p>

        <router-link to="/" class="btn-exit-home">
          <i class="bi bi-arrow-left-circle-fill me-2"></i>
          Về trang chính
        </router-link>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";

import RoomDetailHero from "../components/RoomDetailHero.vue";
import RoomDetailGallery from "../components/RoomDetailGallery.vue";
import RoomDetailInfoPanel from "../components/RoomDetailInfoPanel.vue";
import RoomDetailContactCard from "../components/RoomDetailContactCard.vue";
import RoomDetailEquipmentPanel from "../components/RoomDetailEquipmentPanel.vue";
import SimilarRoomsSection from "../components/SimilarRoomsSection.vue";
import { getRoomGalleryImages } from "../utils/roomGallery";

export default {
  name: "GuestRoomDetailView",
  components: {
    RoomDetailHero,
    RoomDetailGallery,
    RoomDetailInfoPanel,
    RoomDetailContactCard,
    RoomDetailEquipmentPanel,
    SimilarRoomsSection,
  },
  data() {
    return {
      loading: false,
      room: null,
      allRooms: [],
    };
  },
  computed: {
    currentRoomId() {
      return Number(this.$route.params.id);
    },

    galleryImages() {
      return getRoomGalleryImages(this.room);
    },

    similarRooms() {
      if (!this.room) return [];

      const currentType = String(this.room.loai_phong || "")
        .trim()
        .toLowerCase();

      return this.allRooms
        .filter((item) => {
          const itemId = Number(item.ma_phong);
          const itemType = String(item.loai_phong || "")
            .trim()
            .toLowerCase();

          return itemId !== this.currentRoomId && itemType === currentType;
        })
        .slice(0, 3);
    },
  },
  watch: {
    "$route.params.id"() {
      this.loadRoomDetail();

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    },
  },
  methods: {
    async loadRoomDetail() {
      this.loading = true;
      this.room = null;

      try {
        const response = await axios.get("http://localhost:3000/api/phong");
        this.allRooms = Array.isArray(response.data) ? response.data : [];

        this.room =
          this.allRooms.find(
            (item) => Number(item.ma_phong) === this.currentRoomId,
          ) || null;
      } catch (error) {
        console.error("Lỗi tải chi tiết phòng:", error);
        this.room = null;
      } finally {
        this.loading = false;
      }
    },
  },
  mounted() {
    this.loadRoomDetail();
  },
};
</script>

<style scoped>
.guest-room-detail-page {
  min-height: 100vh;
  background:
    radial-gradient(
      circle at top right,
      rgba(37, 99, 235, 0.08),
      transparent 28%
    ),
    linear-gradient(180deg, #ffffff, #f8fbff, #fff7fb);
}

.detail-topbar {
  position: sticky;
  top: 0;
  z-index: 50;
  width: 100%;
  min-height: 78px;
  padding: 14px 28px;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 18px;
}

.brand-mini {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  text-decoration: none;
}

.brand-icon {
  width: 54px;
  height: 54px;
  border-radius: 18px;
  background: linear-gradient(135deg, #dbeafe, #eff6ff);
  color: #2563eb;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  box-shadow: 0 10px 24px rgba(37, 99, 235, 0.12);
}

.brand-mini h3 {
  margin: 0;
  color: #0f172a;
  font-size: 1.35rem;
  font-weight: 900;
}

.brand-mini p {
  margin: 2px 0 0;
  color: #64748b;
  font-size: 0.92rem;
}

.btn-exit-home {
  min-height: 46px;
  padding: 0 20px;
  border-radius: 999px;
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  color: #ffffff;
  text-decoration: none;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 14px 28px rgba(37, 99, 235, 0.22);
  transition: all 0.22s ease;
  white-space: nowrap;
}

.btn-exit-home:hover {
  color: #ffffff;
  transform: translateY(-2px);
  box-shadow: 0 18px 34px rgba(37, 99, 235, 0.28);
}

.detail-shell {
  width: 100%;
  padding: 28px;
}

.loading-box {
  min-height: 360px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.main-detail-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.42fr) minmax(360px, 0.58fr);
  gap: 24px;
  align-items: start;
}

.gallery-col,
.contact-col {
  min-width: 0;
}

.contact-col {
  display: flex;
  flex-direction: column;
}

:deep(.room-contact-card) {
  position: static !important;
  top: auto !important;
}

.mini-guide-card {
  display: flex;
  gap: 16px;
  align-items: flex-start;
  padding: 22px;
  border-radius: 26px;
  background: linear-gradient(135deg, #ffffff, #f8fbff);
  border: 1px solid #e5e7eb;
  box-shadow: 0 16px 34px rgba(15, 23, 42, 0.055);
  transition: all 0.22s ease;
}

.mini-guide-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 42px rgba(37, 99, 235, 0.12);
  border-color: #bfdbfe;
}

.mini-guide-soft {
  background: linear-gradient(135deg, #ffffff, #fff7fb);
}

.mini-guide-icon {
  width: 56px;
  height: 56px;
  border-radius: 18px;
  background: linear-gradient(135deg, #eff6ff, #dbeafe);
  color: #2563eb;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  flex-shrink: 0;
}

.mini-guide-card h4 {
  margin: 0 0 8px;
  color: #0f172a;
  font-size: 1.1rem;
  font-weight: 900;
}

.mini-guide-card p {
  margin: 0;
  color: #64748b;
  line-height: 1.65;
}

.empty-box {
  width: 100%;
  padding: 48px 28px;
  border-radius: 30px;
  background: linear-gradient(180deg, #ffffff, #f8fafc);
  border: 1px solid #e5e7eb;
  text-align: center;
  box-shadow: 0 16px 36px rgba(15, 23, 42, 0.05);
}

@media (max-width: 1199px) {
  .main-detail-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 767px) {
  .detail-topbar {
    align-items: flex-start;
    flex-direction: column;
    padding: 14px 18px;
  }

  .detail-shell {
    padding: 18px;
  }

  .btn-exit-home {
    width: 100%;
  }
}
</style>
