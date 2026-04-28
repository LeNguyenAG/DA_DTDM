<template>
  <aside class="room-contact-card">
    <div class="contact-head">
      <div class="contact-icon">
        <i class="bi bi-telephone-fill"></i>
      </div>
      <div>
        <h4 class="fw-bold mb-1">Liên hệ nhanh</h4>
        <p class="text-muted mb-0">Nếu bạn thấy phòng phù hợp</p>
      </div>
    </div>

    <div class="contact-lines mt-4">
      <div class="contact-line">
        <span>Số điện thoại</span>
        <strong>0355423810</strong>
      </div>

      <div class="contact-line">
        <span>Zalo</span>
        <strong>0355423810</strong>
      </div>

      <div class="contact-line">
        <span>Facebook</span>
        <strong>Trần Lê Nguyên</strong>
      </div>
    </div>

    <div class="contact-note mt-4">
      Gợi ý khi nhắn: “Em muốn hỏi thêm về phòng {{ room?.ten_phong || "" }}”.
    </div>

    <div class="d-grid gap-3 mt-4">
      <a href="#lienhe" class="btn btn-primary rounded-pill py-3">
        <i class="bi bi-chat-dots-fill me-2"></i>
        Đi tới phần liên hệ
      </a>
    </div>
  </aside>
</template>

<script>
export default {
  name: "RoomDetailContactCard",
  props: {
    room: {
      type: Object,
      default: null,
    },
  },
};
</script>

<style scoped>
.room-contact-card {
  width: 100%;
  background: linear-gradient(180deg, #ffffff, #fdf2f8);
  border: 1px solid #e5e7eb;
  border-radius: 30px;
  padding: 28px;
  box-shadow: 0 16px 36px rgba(15, 23, 42, 0.05);
  position: sticky;
  top: 100px;
}

.contact-head {
  display: flex;
  align-items: center;
  gap: 16px;
}

.contact-icon {
  width: 62px;
  height: 62px;
  border-radius: 20px;
  background: linear-gradient(135deg, #fce7f3, #fbcfe8);
  color: #db2777;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.35rem;
}

.contact-lines {
  display: grid;
  gap: 14px;
}

.contact-line {
  padding: 15px 16px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid #e5e7eb;
}

.contact-line span {
  display: block;
  color: #64748b;
  font-size: 0.92rem;
  margin-bottom: 6px;
}

.contact-note {
  padding: 16px 18px;
  border-radius: 18px;
  background: #fff;
  border: 1px dashed #f9a8d4;
  color: #9d174d;
  font-weight: 600;
}
</style>
