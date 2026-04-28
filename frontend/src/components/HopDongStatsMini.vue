<template>
  <div class="soft-card p-4 h-100 mini-card">
    <div class="mini-head mb-3">
      <div class="mini-icon icon-blue">
        <i class="bi bi-bar-chart-fill"></i>
      </div>
      <div>
        <h5 class="fw-bold mb-1">Thống kê hợp đồng</h5>
        <p class="text-muted mb-0">Tổng quan nhanh dữ liệu</p>
      </div>
    </div>

    <div class="stats-list">
      <div class="stat-row">
        <span>Tổng số hợp đồng</span>
        <strong>{{ tongHopDong }}</strong>
      </div>
      <div class="stat-row">
        <span>Còn hiệu lực</span>
        <strong>{{ soConHieuLuc }}</strong>
      </div>
      <div class="stat-row">
        <span>Hết hiệu lực</span>
        <strong>{{ soHetHieuLuc }}</strong>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "HopDongStatsMini",
  props: {
    tongHopDong: Number,
    soConHieuLuc: Number,
    soHetHieuLuc: Number,
  },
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

.icon-blue {
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
}

.stats-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.stat-row {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid #eef2f7;
}

.stat-row:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.stat-row span {
  color: #64748b;
}

.stat-row strong {
  color: #111827;
}
</style>
