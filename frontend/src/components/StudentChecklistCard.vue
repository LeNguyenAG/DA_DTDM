<template>
  <div class="student-card">
    <div class="card-top">
      <div class="big-icon icon-rose">
        <i class="bi bi-check2-square"></i>
      </div>
      <div>
        <h4 class="fw-bold mb-1">Checklist tháng này</h4>
        <p class="text-muted mb-0">Một số việc nhỏ để sinh hoạt gọn gàng hơn</p>
      </div>
    </div>

    <div class="check-list mt-4">
      <label v-for="(item, index) in items" :key="index" class="check-item">
        <input type="checkbox" v-model="item.done" />
        <span :class="{ done: item.done }">{{ item.text }}</span>
      </label>
    </div>

    <div class="summary-box mt-4">
      Bạn đã hoàn thành <strong>{{ doneCount }}/{{ items.length }}</strong> mục
      nhỏ trong tháng này.
    </div>
  </div>
</template>

<script>
export default {
  name: "StudentChecklistCard",
  data() {
    return {
      items: [
        { text: "Kiểm tra hóa đơn tháng hiện tại", done: false },
        { text: "Ghi đúng nội dung chuyển khoản", done: false },
        { text: "Dọn dẹp khu vực học tập/góc bàn", done: false },
        { text: "Lưu lại ảnh giao dịch nếu đã thanh toán", done: false },
      ],
    };
  },
  computed: {
    doneCount() {
      return this.items.filter((item) => item.done).length;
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

.icon-rose {
  background: linear-gradient(135deg, #f43f5e, #e11d48);
}

.check-list {
  display: grid;
  gap: 14px;
}

.check-item {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 14px 16px;
  border-radius: 16px;
  background: #f8fafc;
  border: 1px solid #e5e7eb;
  font-weight: 500;
  color: #334155;
}

.check-item input {
  transform: scale(1.15);
}

.check-item span.done {
  text-decoration: line-through;
  color: #94a3b8;
}

.summary-box {
  padding: 16px 18px;
  border-radius: 18px;
  background: #fff7ed;
  border: 1px solid #fed7aa;
  color: #9a3412;
}
</style>
