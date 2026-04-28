<template>
  <div class="soft-card p-4 h-100 mini-card">
    <div class="mini-head mb-3">
      <div class="mini-icon icon-orange">
        <i class="bi bi-exclamation-circle-fill"></i>
      </div>
      <div>
        <h5 class="fw-bold mb-1">Gợi ý kiểm tra dữ liệu</h5>
        <p class="text-muted mb-0">Một số điều admin nên lưu ý</p>
      </div>
    </div>

    <div class="tip-item">
      <i class="bi bi-check2-circle text-success me-2"></i>
      Kiểm tra số điện thoại nhập đúng định dạng
    </div>

    <div class="tip-item">
      <i class="bi bi-check2-circle text-success me-2"></i>
      Rà soát CCCD để tránh dữ liệu trùng lặp
    </div>

    <div class="tip-item">
      <i class="bi bi-check2-circle text-success me-2"></i>
      Cập nhật đúng trường học để tiện quản lý lâu dài
    </div>
  </div>
</template>

<script>
export default {
  name: "SinhVienDataTips",
};
</script>

<style scoped>
.mini-card {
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
</style>
