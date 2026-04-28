<template>
  <div class="soft-card p-4 h-100 board-card">
    <div class="mini-head mb-3">
      <div class="mini-icon icon-orange">
        <i class="bi bi-megaphone-fill"></i>
      </div>
      <div>
        <h5 class="fw-bold mb-1">Lưu ý quản trị</h5>
        <p class="text-muted mb-0">Theo dõi và kiểm soát thanh toán</p>
      </div>
    </div>

    <div class="tip-item">
      <i class="bi bi-check2-circle text-success me-2"></i>
      Rà soát chỉ số điện trước khi tạo hóa đơn mới
    </div>

    <div class="tip-item">
      <i class="bi bi-check2-circle text-success me-2"></i>
      Tránh tạo trùng hóa đơn cùng phòng, tháng và năm
    </div>

    <div class="tip-item">
      <i class="bi bi-check2-circle text-success me-2"></i>
      Xác nhận thanh toán ngay khi sinh viên hoàn tất giao dịch
    </div>

    <div class="note-box mt-4">
      <i class="bi bi-arrow-right-circle-fill me-2"></i>
      Gợi ý tiếp theo: hoàn thiện trang
      <strong>sinh viên xem hóa đơn của mình</strong>
    </div>
  </div>
</template>

<script>
export default {
  name: "HoaDonNoticeBoard",
};
</script>

<style scoped>
.board-card {
  border-radius: 24px;
}

.mini-head {
  display: flex;
  align-items: center;
  gap: 14px;
}

.mini-icon {
  width: 52px;
  height: 52px;
  border-radius: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.2rem;
}

.icon-orange {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.tip-item {
  padding: 12px 0;
  border-bottom: 1px solid #eef2f7;
  color: #475569;
  font-weight: 500;
}

.tip-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.note-box {
  padding: 14px 16px;
  border-radius: 16px;
  background: #eff6ff;
  border: 1px solid #dbeafe;
  color: #1d4ed8;
  font-weight: 500;
}
</style>
