<template>
  <div class="student-card">
    <div class="card-top">
      <div class="big-icon icon-cyan">
        <i class="bi bi-qr-code-scan"></i>
      </div>
      <div>
        <h4 class="fw-bold mb-1">QR thanh toán</h4>
        <p class="text-muted mb-0">Quét mã để chuyển khoản nhanh chóng</p>
      </div>
    </div>

    <div class="qr-layout mt-4">
      <div class="qr-preview">
        <img
          v-if="!hasError"
          :src="currentQr"
          alt="QR thanh toán"
          class="qr-image"
          @error="onImageError"
        />

        <div v-else class="qr-error-box">
          <i class="bi bi-image text-danger"></i>
          <p class="mb-1 fw-semibold">Không tải được ảnh QR</p>
          <small class="text-muted">
            Kiểm tra lại file QR trong thư mục <b>public/image</b>
          </small>
        </div>
      </div>

      <div class="qr-side">
        <div class="qr-tip">
          <strong>Mẹo nhỏ:</strong>
          Sau khi quét mã, bạn nên ghi đúng nội dung chuyển khoản để admin dễ
          xác nhận hơn.
        </div>

        <div class="transfer-box">
          <span class="transfer-label">Nội dung chuyển khoản gợi ý</span>
          <div class="transfer-content">
            {{ transferContent }}
          </div>

          <button
            class="btn btn-primary rounded-pill px-4 mt-3"
            @click="copyTransferContent"
          >
            <i class="bi bi-copy me-2"></i>
            Sao chép nội dung
          </button>
        </div>

        <div class="guide-box">
          <h6 class="fw-bold mb-2">Hướng dẫn nhanh</h6>
          <ul class="guide-list mb-0">
            <li>Kiểm tra đúng số tiền trước khi chuyển.</li>
            <li>Ghi đúng nội dung để admin đối chiếu nhanh.</li>
            <li>Giữ lại ảnh chụp giao dịch nếu cần xác nhận.</li>
          </ul>
        </div>

        <div v-if="message" class="alert alert-info mb-0">
          {{ message }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "StudentPaymentQRCard",
  props: {
    qrImage: {
      type: String,
      default: "/image/qr-thanh-toan.jpg",
    },
    student: {
      type: Object,
      default: null,
    },
    bill: {
      type: Object,
      default: null,
    },
    room: {
      type: Object,
      default: null,
    },
  },
  data() {
    return {
      hasError: false,
      message: "",
    };
  },
  computed: {
    currentQr() {
      return this.qrImage || "/image/qr-thanh-toan.jpg";
    },
    transferContent() {
      const ten = this.student?.ho_ten || "SINH VIEN";
      const phong = this.room?.ten_phong || this.bill?.ma_phong || "PHONG";
      const thang = this.bill?.thang || "MM";
      const nam = this.bill?.nam || "YYYY";

      return `TIEN PHONG ${phong} - ${ten} - THANG ${thang}/${nam}`;
    },
  },
  methods: {
    onImageError() {
      this.hasError = true;
    },
    async copyTransferContent() {
      try {
        await navigator.clipboard.writeText(this.transferContent);
        this.message = "Đã sao chép nội dung chuyển khoản";
      } catch (error) {
        this.message = "Không thể sao chép nội dung";
      }
    },
  },
};
</script>

<style scoped>
.student-card {
  background: linear-gradient(180deg, #ffffff, #f8fafc);
  border: 1px solid #e5e7eb;
  border-radius: 26px;
  padding: 26px;
  box-shadow: 0 16px 36px rgba(15, 23, 42, 0.06);
}

.card-top {
  display: flex;
  gap: 16px;
  align-items: center;
}

.big-icon {
  width: 64px;
  height: 64px;
  border-radius: 20px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.45rem;
  flex-shrink: 0;
}

.icon-cyan {
  background: linear-gradient(135deg, #0891b2, #2563eb);
}

.qr-layout {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 24px;
  align-items: start;
}

.qr-preview {
  display: flex;
  justify-content: center;
}

.qr-image {
  width: 280px;
  max-width: 100%;
  border-radius: 22px;
  border: 1px solid #e5e7eb;
  background: white;
  padding: 14px;
  box-shadow: 0 12px 24px rgba(15, 23, 42, 0.06);
}

.qr-error-box {
  width: 280px;
  max-width: 100%;
  border-radius: 18px;
  border: 1px dashed #fca5a5;
  background: #fff1f2;
  padding: 22px;
  text-align: center;
}

.qr-side {
  display: grid;
  gap: 16px;
}

.qr-tip,
.transfer-box,
.guide-box {
  padding: 18px;
  border-radius: 18px;
  background: #f8fafc;
  border: 1px solid #e5e7eb;
}

.transfer-label {
  display: block;
  color: #64748b;
  margin-bottom: 10px;
  font-weight: 600;
}

.transfer-content {
  padding: 14px 16px;
  border-radius: 14px;
  background: #eff6ff;
  border: 1px solid #dbeafe;
  color: #1d4ed8;
  font-weight: 700;
  line-height: 1.6;
  word-break: break-word;
}

.guide-list {
  padding-left: 18px;
  color: #475569;
  line-height: 1.8;
}

@media (max-width: 991px) {
  .qr-layout {
    grid-template-columns: 1fr;
  }
}
</style>
