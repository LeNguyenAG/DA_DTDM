<template>
  <div class="student-card">
    <div class="card-top">
      <div class="big-icon icon-teal">
        <i class="bi bi-calendar-range-fill"></i>
      </div>
      <div>
        <h4 class="fw-bold mb-1">Timeline thuê trọ</h4>
        <p class="text-muted mb-0">Theo dõi tiến trình hợp đồng của bạn</p>
      </div>
    </div>

    <div v-if="contract" class="timeline mt-4">
      <div class="timeline-item done">
        <div class="dot"></div>
        <div class="content">
          <h6 class="fw-bold mb-1">Bắt đầu thuê</h6>
          <p class="mb-0 text-muted">{{ formatDate(contract.ngay_bat_dau) }}</p>
        </div>
      </div>

      <div class="timeline-item active">
        <div class="dot"></div>
        <div class="content">
          <h6 class="fw-bold mb-1">Hợp đồng hiện tại</h6>
          <p class="mb-0 text-muted">
            Trạng thái:
            <strong>{{ contract.trang_thai || "--" }}</strong>
          </p>
        </div>
      </div>

      <div class="timeline-item">
        <div class="dot"></div>
        <div class="content">
          <h6 class="fw-bold mb-1">Kết thúc hợp đồng</h6>
          <p class="mb-0 text-muted">
            {{ formatDate(contract.ngay_ket_thuc) }}
          </p>
        </div>
      </div>
    </div>

    <div v-else class="text-muted mt-4">
      Chưa có thông tin hợp đồng để hiển thị.
    </div>
  </div>
</template>

<script>
export default {
  name: "StudentRentalTimeline",
  props: {
    contract: {
      type: Object,
      default: null,
    },
  },
  methods: {
    formatDate(value) {
      if (!value) return "--";
      return new Date(value).toLocaleDateString("vi-VN");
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

.icon-teal {
  background: linear-gradient(135deg, #0f766e, #14b8a6);
}

.timeline {
  display: grid;
  gap: 18px;
}

.timeline-item {
  display: flex;
  gap: 16px;
  align-items: flex-start;
  position: relative;
}

.timeline-item:not(:last-child)::after {
  content: "";
  position: absolute;
  left: 10px;
  top: 28px;
  width: 2px;
  height: calc(100% + 8px);
  background: #dbeafe;
}

.dot {
  width: 22px;
  height: 22px;
  border-radius: 999px;
  background: #cbd5e1;
  flex-shrink: 0;
  margin-top: 2px;
}

.timeline-item.done .dot {
  background: #22c55e;
}

.timeline-item.active .dot {
  background: #2563eb;
  box-shadow: 0 0 0 6px rgba(37, 99, 235, 0.12);
}

.content {
  padding: 14px 16px;
  border-radius: 16px;
  background: #f8fafc;
  border: 1px solid #e5e7eb;
  width: 100%;
}
</style>
