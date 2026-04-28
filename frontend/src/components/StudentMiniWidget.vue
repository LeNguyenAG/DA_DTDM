<template>
  <div class="student-card">
    <div class="card-top">
      <div class="big-icon icon-purple">
        <i class="bi bi-emoji-smile-fill"></i>
      </div>
      <div>
        <h4 class="fw-bold mb-1">Góc thư giãn nhỏ</h4>
        <p class="text-muted mb-0">Một chút màu sắc cho không gian sinh viên</p>
      </div>
    </div>

    <div class="widget-layout mt-4">
      <div class="quote-box">“{{ currentQuote }}”</div>

      <button
        class="btn btn-outline-primary rounded-pill px-4 py-2"
        @click="nextQuote"
      >
        <i class="bi bi-arrow-repeat me-2"></i>
        Đổi câu khác
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: "StudentMiniWidget",
  data() {
    return {
      index: 0,
      quotes: [
        "Cố gắng một chút hôm nay, nhẹ lòng hơn ngày mai.",
        "Thuê trọ ổn định thì học tập cũng yên tâm hơn.",
        "Đừng quên kiểm tra hóa đơn trước hạn nhé.",
        "Một ngày tốt lành bắt đầu từ việc ngủ đủ giấc.",
      ],
    };
  },
  computed: {
    currentQuote() {
      return this.quotes[this.index];
    },
  },
  methods: {
    nextQuote() {
      this.index = (this.index + 1) % this.quotes.length;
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

.icon-purple {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.widget-layout {
  display: grid;
  gap: 18px;
}

.quote-box {
  padding: 22px;
  border-radius: 20px;
  background: #faf5ff;
  border: 1px solid #e9d5ff;
  color: #6b21a8;
  font-weight: 600;
  line-height: 1.8;
  font-size: 1.05rem;
}
</style>
