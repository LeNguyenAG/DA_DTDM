<template>
  <section class="room-info-panel">
    <div class="panel-head">
      <div class="panel-icon">
        <i class="bi bi-card-checklist"></i>
      </div>

      <div>
        <h4 class="fw-bold mb-1">Thông tin chi tiết</h4>
        <p class="text-muted mb-0">Những dữ liệu cần thiết trước khi liên hệ</p>
      </div>
    </div>

    <div class="info-layout mt-4">
      <div class="info-grid">
        <div class="info-item">
          <span>Mã phòng</span>
          <strong>{{ room?.ma_phong || "--" }}</strong>
        </div>

        <div class="info-item">
          <span>Tên phòng</span>
          <strong>{{ room?.ten_phong || "--" }}</strong>
        </div>

        <div class="info-item">
          <span>Loại phòng</span>
          <strong>{{ room?.loai_phong || "--" }}</strong>
        </div>

        <div class="info-item">
          <span>Giá phòng</span>
          <strong>{{ formatCurrency(room?.gia_phong) }}</strong>
        </div>

        <div class="info-item">
          <span>Sức chứa</span>
          <strong>{{ room?.suc_chua || "--" }} người</strong>
        </div>

        <div class="info-item">
          <span>Đang ở</span>
          <strong>{{ room?.so_nguoi_hien_tai || 0 }} người</strong>
        </div>

        <div class="info-item">
          <span>Tiền nước</span>
          <strong>{{ formatCurrency(room?.tien_nuoc_co_dinh) }}</strong>
        </div>

        <div class="info-item">
          <span>Trạng thái</span>
          <strong>{{ statusText }}</strong>
        </div>
      </div>

      <aside class="summary-card">
        <div class="summary-top">
          <div class="summary-icon">
            <i class="bi bi-stars"></i>
          </div>

          <div>
            <h4>Tóm tắt nhanh</h4>
            <p>Xem nhanh mức phù hợp của phòng</p>
          </div>
        </div>

        <div class="occupancy-box mt-4">
          <div class="occupancy-row">
            <span>Mức lấp đầy</span>
            <strong>{{ occupancyPercent }}%</strong>
          </div>

          <div class="progress-track">
            <div
              class="progress-fill"
              :style="{ width: occupancyPercent + '%' }"
            ></div>
          </div>

          <p class="occupancy-text mb-0">
            Còn lại <strong>{{ availableSlots }}</strong> chỗ trống trong phòng.
          </p>
        </div>

        <div class="summary-list mt-4">
          <div class="summary-line">
            <div class="line-icon icon-blue">
              <i class="bi bi-wallet2"></i>
            </div>
            <div>
              <span>Chi phí dự kiến</span>
              <strong>{{ formatCurrency(estimatedMonthlyCost) }}/tháng</strong>
            </div>
          </div>

          <div class="summary-line">
            <div class="line-icon icon-green">
              <i class="bi bi-person-check-fill"></i>
            </div>
            <div>
              <span>Phù hợp</span>
              <strong>{{ suitableText }}</strong>
            </div>
          </div>

          <div class="summary-line">
            <div class="line-icon icon-pink">
              <i class="bi bi-lightning-charge-fill"></i>
            </div>
            <div>
              <span>Gợi ý</span>
              <strong>{{ suggestionText }}</strong>
            </div>
          </div>
        </div>

        <div class="summary-note mt-4">
          <i class="bi bi-info-circle-fill me-2"></i>
          Giá hiển thị mang tính tham khảo, chưa bao gồm các khoản phát sinh nếu
          có.
        </div>
      </aside>
    </div>
  </section>
</template>

<script>
export default {
  name: "RoomDetailInfoPanel",
  props: {
    room: {
      type: Object,
      default: null,
    },
  },
  computed: {
    statusText() {
      const status = String(this.room?.trang_thai || "").toLowerCase();

      if (status === "trong") return "Phòng trống";
      if (status === "con_cho") return "Còn chỗ";
      if (status === "day") return "Đã đầy";

      return "--";
    },

    availableSlots() {
      const sucChua = Number(this.room?.suc_chua || 0);
      const dangO = Number(this.room?.so_nguoi_hien_tai || 0);
      return Math.max(sucChua - dangO, 0);
    },

    occupancyPercent() {
      const sucChua = Number(this.room?.suc_chua || 0);
      const dangO = Number(this.room?.so_nguoi_hien_tai || 0);

      if (sucChua <= 0) return 0;

      const percent = Math.round((dangO / sucChua) * 100);
      return Math.min(Math.max(percent, 0), 100);
    },

    estimatedMonthlyCost() {
      const giaPhong = Number(this.room?.gia_phong || 0);
      const tienNuoc = Number(this.room?.tien_nuoc_co_dinh || 0);
      return giaPhong + tienNuoc;
    },

    suitableText() {
      const loaiPhong = String(this.room?.loai_phong || "").toLowerCase();
      const sucChua = Number(this.room?.suc_chua || 0);

      if (loaiPhong.includes("vip")) {
        return "Sinh viên thích không gian riêng, tiện nghi";
      }

      if (sucChua >= 4) {
        return "Nhóm sinh viên ở ghép tiết kiệm";
      }

      return "Sinh viên cần phòng gọn, dễ sinh hoạt";
    },

    suggestionText() {
      if (this.availableSlots <= 0) {
        return "Nên xem thêm phòng còn chỗ";
      }

      if (this.availableSlots === 1) {
        return "Còn ít chỗ, nên liên hệ sớm";
      }

      return "Phù hợp để đặt lịch xem phòng";
    },
  },
  methods: {
    formatCurrency(value) {
      if (!value && value !== 0) return "--";
      return Number(value).toLocaleString("vi-VN") + " VNĐ";
    },
  },
};
</script>

<style scoped>
.room-info-panel {
  width: 100%;
  background: linear-gradient(180deg, #ffffff, #f8fbff);
  border: 1px solid #e5e7eb;
  border-radius: 30px;
  padding: 28px;
  box-shadow: 0 16px 36px rgba(15, 23, 42, 0.05);
}

.panel-head {
  display: flex;
  align-items: center;
  gap: 16px;
}

.panel-icon {
  width: 62px;
  height: 62px;
  border-radius: 20px;
  background: linear-gradient(135deg, #eff6ff, #dbeafe);
  color: #2563eb;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.35rem;
}

.info-layout {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 24px;
  align-items: stretch;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.info-item {
  padding: 18px;
  border-radius: 18px;
  background: #f8fafc;
  border: 1px solid #e5e7eb;
  transition: all 0.22s ease;
}

.info-item:hover {
  transform: translateY(-3px);
  background: #ffffff;
  box-shadow: 0 12px 26px rgba(15, 23, 42, 0.06);
}

.info-item span {
  display: block;
  color: #64748b;
  font-size: 0.92rem;
  margin-bottom: 8px;
}

.info-item strong {
  color: #0f172a;
}

.summary-card {
  height: 100%;
  padding: 24px;
  border-radius: 24px;
  background:
    radial-gradient(
      circle at top right,
      rgba(37, 99, 235, 0.12),
      transparent 32%
    ),
    linear-gradient(135deg, #ffffff, #f8fbff, #fff7fb);
  border: 1px solid #e5e7eb;
  box-shadow: 0 14px 32px rgba(15, 23, 42, 0.055);
}

.summary-top {
  display: flex;
  align-items: center;
  gap: 14px;
}

.summary-icon {
  width: 58px;
  height: 58px;
  border-radius: 18px;
  background: linear-gradient(135deg, #2563eb, #60a5fa);
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  box-shadow: 0 12px 24px rgba(37, 99, 235, 0.2);
}

.summary-top h4 {
  margin: 0 0 4px;
  color: #0f172a;
  font-size: 1.25rem;
  font-weight: 900;
}

.summary-top p {
  margin: 0;
  color: #64748b;
}

.occupancy-box {
  padding: 18px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.86);
  border: 1px solid #e5e7eb;
}

.occupancy-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 13px;
  color: #475569;
}

.occupancy-row strong {
  color: #2563eb;
  font-weight: 900;
}

.progress-track {
  width: 100%;
  height: 10px;
  border-radius: 999px;
  background: #e5e7eb;
  overflow: hidden;
  margin-bottom: 12px;
}

.progress-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #2563eb, #60a5fa);
  transition: width 0.35s ease;
}

.occupancy-text {
  color: #64748b;
}

.occupancy-text strong {
  color: #0f172a;
}

.summary-list {
  display: grid;
  gap: 13px;
}

.summary-line {
  display: flex;
  align-items: center;
  gap: 13px;
  padding: 15px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.86);
  border: 1px solid #e5e7eb;
  transition: all 0.22s ease;
}

.summary-line:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 26px rgba(37, 99, 235, 0.09);
}

.line-icon {
  width: 46px;
  height: 46px;
  border-radius: 15px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.icon-blue {
  background: #eff6ff;
  color: #2563eb;
}

.icon-green {
  background: #f0fdf4;
  color: #16a34a;
}

.icon-pink {
  background: #fdf2f8;
  color: #db2777;
}

.summary-line span {
  display: block;
  color: #64748b;
  font-size: 0.88rem;
  margin-bottom: 4px;
}

.summary-line strong {
  color: #0f172a;
  font-size: 0.95rem;
}

.summary-note {
  padding: 15px;
  border-radius: 18px;
  background: #eff6ff;
  border: 1px solid #dbeafe;
  color: #1d4ed8;
  font-weight: 700;
  line-height: 1.55;
}

@media (max-width: 1199px) {
  .info-layout {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 767px) {
  .room-info-panel {
    padding: 22px;
  }

  .info-grid {
    grid-template-columns: 1fr;
  }
}
</style>
