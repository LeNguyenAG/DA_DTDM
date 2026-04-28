<template>
  <div class="feature-panel">
    <div class="panel-top">
      <span class="feature-chip">
        <i class="bi bi-stars me-2"></i>
        Student Portal
      </span>
    </div>

    <h1 class="feature-title mt-3">
      Khu vực sinh viên
      <span class="gradient-text">năng động, hiện đại và dễ dùng</span>
    </h1>

    <p class="feature-desc mt-3">
      Đăng nhập để theo dõi phòng đang thuê, hóa đơn, thông tin cá nhân và QR
      thanh toán ngay trong một không gian gọn gàng nhưng vẫn đủ thú vị.
    </p>

    <div class="feature-cards mt-4">
      <div class="mini-feature">
        <i class="bi bi-house-heart-fill"></i>
        <div>
          <strong>Phòng đang thuê</strong>
          <p class="mb-0">Xem nhanh thông tin phòng hiện tại</p>
        </div>
      </div>

      <div class="mini-feature">
        <i class="bi bi-receipt-cutoff"></i>
        <div>
          <strong>Hóa đơn gần nhất</strong>
          <p class="mb-0">Theo dõi tình trạng thanh toán</p>
        </div>
      </div>

      <div class="mini-feature">
        <i class="bi bi-qr-code-scan"></i>
        <div>
          <strong>QR thanh toán</strong>
          <p class="mb-0">Quét mã chuyển khoản nhanh</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "StudentPortalFeaturePanel",
};
</script>

<style scoped>
.feature-panel {
  background:
    radial-gradient(
      circle at top left,
      rgba(59, 130, 246, 0.14),
      transparent 24%
    ),
    radial-gradient(
      circle at bottom right,
      rgba(16, 185, 129, 0.12),
      transparent 20%
    ),
    linear-gradient(180deg, #ffffff, #f8fbff);
  border: 1px solid #e5e7eb;
  border-radius: 30px;
  padding: 30px;
  box-shadow: 0 24px 60px rgba(15, 23, 42, 0.08);
}

.feature-chip {
  display: inline-block;
  padding: 8px 14px;
  border-radius: 999px;
  background: #eff6ff;
  color: #1d4ed8;
  font-weight: 700;
}

.feature-title {
  font-size: 2.4rem;
  line-height: 1.2;
  font-weight: 800;
  color: #0f172a;
}

.feature-desc {
  color: #64748b;
  font-size: 1.03rem;
  max-width: 620px;
}

.feature-cards {
  display: grid;
  gap: 14px;
}

.mini-feature {
  display: flex;
  gap: 14px;
  align-items: flex-start;
  background: rgba(255, 255, 255, 0.82);
  border: 1px solid #e5e7eb;
  border-radius: 20px;
  padding: 16px;
}

.mini-feature i {
  font-size: 1.25rem;
  color: #2563eb;
}
</style>
