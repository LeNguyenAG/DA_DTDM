<template>
  <div class="col-md-6 col-xl-3">
    <div class="stat-card h-100">
      <div class="stat-icon" :class="iconClass">
        <i :class="icon"></i>
      </div>

      <p class="stat-label mb-2">{{ label }}</p>
      <h3 class="fw-bold mb-1">{{ value }}</h3>
      <p class="stat-note mb-0">{{ note }}</p>
    </div>
  </div>
</template>

<script>
export default {
  name: "AdminStatCard",
  props: {
    icon: String,
    label: String,
    value: [String, Number],
    note: String,
    iconClass: String,
  },
};
</script>

<style scoped>
.stat-card {
  background: linear-gradient(180deg, #ffffff, #f8fafc);
  border: 1px solid #e5e7eb;
  border-radius: 22px;
  padding: 22px;
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.06);
  transition: all 0.25s ease;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 18px 38px rgba(15, 23, 42, 0.1);
}

.stat-icon {
  width: 56px;
  height: 56px;
  border-radius: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.25rem;
  margin-bottom: 14px;
}

.icon-blue {
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
}

.icon-green {
  background: linear-gradient(135deg, #16a34a, #15803d);
}

.icon-orange {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.icon-red {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.stat-label {
  color: #64748b;
  font-weight: 600;
}

.stat-note {
  color: #94a3b8;
  font-size: 0.92rem;
}
</style>
