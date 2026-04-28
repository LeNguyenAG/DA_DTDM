<template>
  <div class="soft-card p-4 h-100 mini-card action-note">
    <div class="mini-head mb-3">
      <div class="mini-icon icon-green">
        <i class="bi bi-lightbulb-fill"></i>
      </div>
      <div>
        <h5 class="fw-bold mb-1">Nhắc việc quản trị</h5>
        <p class="text-muted mb-0">Bước tiếp theo sau khi quản lý sinh viên</p>
      </div>
    </div>

    <p class="text-muted mb-3">
      Sau khi thêm hoặc cập nhật sinh viên, admin có thể tiếp tục lập hợp đồng
      thuê, gán sinh viên vào phòng phù hợp và theo dõi hóa đơn về sau.
    </p>

    <div class="note-box">
      <i class="bi bi-arrow-right-circle-fill me-2"></i>
      Gợi ý tiếp theo: hoàn thiện module <strong>Quản lý hợp đồng</strong>
    </div>
  </div>
</template>

<script>
export default {
  name: "SinhVienActionNote",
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

.icon-green {
  background: linear-gradient(135deg, #16a34a, #15803d);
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
