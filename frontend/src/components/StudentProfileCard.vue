<template>
  <div class="student-card">
    <div class="card-top">
      <div class="big-icon icon-blue">
        <i class="bi bi-person-vcard-fill"></i>
      </div>
      <div>
        <h4 class="fw-bold mb-1">Hồ sơ sinh viên</h4>
        <p class="text-muted mb-0">
          Thông tin cá nhân đang được lưu trong hệ thống
        </p>
      </div>
    </div>

    <div class="profile-grid mt-4">
      <div class="profile-item">
        <span>Họ tên</span>
        <strong>{{ student?.ho_ten || "Chưa có dữ liệu" }}</strong>
      </div>
      <div class="profile-item">
        <span>Giới tính</span>
        <strong>{{ student?.gioi_tinh || "--" }}</strong>
      </div>
      <div class="profile-item">
        <span>Ngày sinh</span>
        <strong>{{ formatDate(student?.ngay_sinh) }}</strong>
      </div>
      <div class="profile-item">
        <span>Số điện thoại</span>
        <strong>{{ student?.so_dien_thoai || "--" }}</strong>
      </div>
      <div class="profile-item">
        <span>CCCD</span>
        <strong>{{ student?.cccd || "--" }}</strong>
      </div>
      <div class="profile-item">
        <span>Trường</span>
        <strong>{{ student?.truong || "--" }}</strong>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "StudentProfileCard",
  props: {
    student: {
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

.icon-blue {
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
}

.profile-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.profile-item {
  padding: 16px;
  border-radius: 18px;
  background: #f8fafc;
  border: 1px solid #e5e7eb;
}

.profile-item span {
  display: block;
  color: #64748b;
  font-size: 0.92rem;
  margin-bottom: 8px;
}

.profile-item strong {
  color: #0f172a;
  line-height: 1.6;
}

@media (max-width: 767px) {
  .profile-grid {
    grid-template-columns: 1fr;
  }
}
</style>
