<template>
  <div class="student-card">
    <div class="card-top">
      <div class="big-icon icon-pink">
        <i class="bi bi-magic"></i>
      </div>
      <div>
        <h4 class="fw-bold mb-1">Tiện ích nhanh</h4>
        <p class="text-muted mb-0">
          Một vài thao tác nhỏ nhưng hữu ích cho sinh viên
        </p>
      </div>
    </div>

    <div class="tools-grid mt-4">
      <button class="tool-card" @click="copySupport">
        <i class="bi bi-telephone-fill"></i>
        <span>SĐT hỗ trợ</span>
      </button>

      <button class="tool-card" @click="copyBankNote">
        <i class="bi bi-wallet2"></i>
        <span>Nội dung CK</span>
      </button>

      <button class="tool-card" @click="randomColor">
        <i class="bi bi-palette-fill"></i>
        <span>Đổi mood</span>
      </button>

      <button class="tool-card" @click="showJoke = !showJoke">
        <i class="bi bi-emoji-laughing-fill"></i>
        <span>Mini vui vẻ</span>
      </button>
    </div>

    <div v-if="message" class="alert alert-info mt-3 mb-0">
      {{ message }}
    </div>

    <div v-if="showJoke" class="fun-box mt-3">
      {{ jokes[jokeIndex] }}
    </div>
  </div>
</template>

<script>
export default {
  name: "StudentQuickTools",
  data() {
    return {
      message: "",
      showJoke: false,
      jokeIndex: 0,
      jokes: [
        "Nhắc nhẹ: đóng tiền phòng đúng hạn để wifi không buồn.",
        "Phòng sạch thì tâm trạng sáng, deadline đỡ đáng sợ hơn.",
        "Tiền chưa đóng nhưng tinh thần phải luôn đầy năng lượng.",
      ],
    };
  },
  methods: {
    async copySupport() {
      await navigator.clipboard.writeText("0909123456");
      this.message = "Đã sao chép số điện thoại hỗ trợ";
    },
    async copyBankNote() {
      await navigator.clipboard.writeText("TIEN PHONG - HO TEN - THANG");
      this.message = "Đã sao chép nội dung chuyển khoản";
    },
    randomColor() {
      this.jokeIndex = Math.floor(Math.random() * this.jokes.length);
      this.message = "Mood mới đã sẵn sàng";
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

.icon-pink {
  background: linear-gradient(135deg, #ec4899, #8b5cf6);
}

.tools-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.tool-card {
  border: 1px solid #e5e7eb;
  background: #fff;
  border-radius: 20px;
  padding: 18px 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  color: #334155;
  font-weight: 700;
  min-height: 130px;
}

.tool-card i {
  font-size: 1.35rem;
}

.tool-card:hover {
  transform: translateY(-3px);
  background: #f8fbff;
}

.fun-box {
  padding: 18px;
  border-radius: 18px;
  background: #faf5ff;
  border: 1px solid #e9d5ff;
  color: #6b21a8;
  font-weight: 600;
}

@media (max-width: 991px) {
  .tools-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 575px) {
  .tools-grid {
    grid-template-columns: 1fr;
  }
}
</style>
