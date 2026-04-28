<template>
  <div class="soft-card p-4 h-100 board-card">
    <div class="mini-head mb-3">
      <div class="mini-icon icon-orange">
        <i class="bi bi-exclamation-triangle-fill"></i>
      </div>
      <div>
        <h5 class="fw-bold mb-1">Lưu ý quản trị</h5>
        <p class="text-muted mb-0">Những điều nên theo dõi</p>
      </div>
    </div>

    <div class="tip-item">
      <i class="bi bi-check2-circle text-success me-2"></i>
      Hợp đồng mới nên gắn đúng mã phòng và mã sinh viên
    </div>

    <div class="tip-item">
      <i class="bi bi-check2-circle text-success me-2"></i>
      Rà soát thời gian hiệu lực trước khi lập hóa đơn
    </div>

    <div class="tip-item">
      <i class="bi bi-check2-circle text-success me-2"></i>
      Cập nhật trạng thái hợp đồng đúng khi sinh viên hết thuê
    </div>

    <div class="note-box mt-4">
      <i class="bi bi-arrow-right-circle-fill me-2"></i>
      Gợi ý tiếp theo: hoàn thiện module <strong>Quản lý hóa đơn</strong>
    </div>
  </div>
</template>

<script>
export default {
  name: "HopDongNoticeBoard",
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
