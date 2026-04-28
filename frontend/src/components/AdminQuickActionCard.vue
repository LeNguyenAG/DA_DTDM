<template>
  <div class="quick-card h-100">
    <div class="quick-top">
      <div class="quick-icon" :class="iconClass">
        <i :class="icon"></i>
      </div>
      <span class="quick-arrow">
        <i class="bi bi-arrow-up-right"></i>
      </span>
    </div>

    <h5 class="fw-bold mt-3 mb-2">{{ title }}</h5>
    <p class="text-muted mb-3 quick-desc">{{ description }}</p>

    <router-link
      v-if="to"
      :to="to"
      class="btn btn-outline-primary rounded-pill px-4 btn-sm-action"
    >
      {{ buttonText }}
    </router-link>

    <button
      v-else
      class="btn btn-outline-secondary rounded-pill px-4 btn-sm-action"
      disabled
    >
      {{ buttonText }}
    </button>
  </div>
</template>

<script>
export default {
  name: "AdminQuickActionCard",
  props: {
    title: String,
    description: String,
    icon: String,
    iconClass: String,
    to: String,
    buttonText: {
      type: String,
      default: "Xem thêm",
    },
  },
};
</script>

<style scoped>
.quick-card {
  background: linear-gradient(180deg, #ffffff, #f8fafc);
  border: 1px solid #e5e7eb;
  border-radius: 22px;
  padding: 20px;
  box-shadow: 0 12px 28px rgba(15, 23, 42, 0.06);
  transition: all 0.25s ease;
  overflow: hidden;
}

.quick-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 18px 40px rgba(15, 23, 42, 0.1);
}

.quick-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.quick-icon {
  width: 52px;
  height: 52px;
  border-radius: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.2rem;
}

.quick-arrow {
  width: 36px;
  height: 36px;
  border-radius: 12px;
  background: #f8fafc;
  border: 1px solid #e5e7eb;
  color: #64748b;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.quick-desc {
  min-height: 66px;
}

.btn-sm-action {
  min-height: 40px;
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
</style>
