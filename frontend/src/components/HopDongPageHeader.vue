<template>
  <div class="hd-header-wrap">
    <div class="hd-header-card">
      <div class="row align-items-center g-4">
        <div class="col-lg-8">
          <span class="hd-chip">
            <i class="bi bi-file-earmark-text-fill me-2"></i>
            Contract Management Module
          </span>

          <h2 class="hd-title mt-3 mb-2">
            Quản lý hợp đồng thuê trọ theo hướng
            <span class="gradient-text">rõ ràng, đồng bộ và chuyên nghiệp</span>
          </h2>

          <p class="hd-desc mb-0">
            Theo dõi danh sách hợp đồng, thời gian hiệu lực, tiền cọc và tình
            trạng thuê của từng sinh viên trong hệ thống quản lý.
          </p>
        </div>

        <div class="col-lg-4">
          <div class="hd-header-side">
            <div class="side-icon">
              <i class="bi bi-journal-check"></i>
            </div>
            <h5 class="fw-bold mt-3 mb-2">Quản lý có hệ thống</h5>
            <p class="mb-3 text-muted">
              Lập, cập nhật và kiểm soát hợp đồng thuê phòng trong một giao diện
              tập trung.
            </p>
            <button
              class="btn btn-primary rounded-pill px-4 py-2 w-100"
              @click="$emit('add-new')"
            >
              <i class="bi bi-plus-circle me-2"></i>
              Tạo hợp đồng mới
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "HopDongPageHeader",
};
</script>

<style scoped>
.hd-header-wrap {
  position: relative;
}

.hd-header-card {
  background:
    radial-gradient(
      circle at top right,
      rgba(37, 99, 235, 0.12),
      transparent 22%
    ),
    linear-gradient(180deg, #ffffff, #f8fbff);
  border: 1px solid #e5e7eb;
  border-radius: 28px;
  padding: 28px;
  box-shadow: 0 18px 42px rgba(15, 23, 42, 0.08);
}

.hd-chip {
  display: inline-block;
  padding: 8px 14px;
  border-radius: 999px;
  background: #eff6ff;
  color: #1d4ed8;
  font-weight: 700;
  font-size: 0.92rem;
}

.hd-title {
  font-size: 2rem;
  line-height: 1.25;
  font-weight: 800;
  color: #111827;
}

.hd-desc {
  color: #64748b;
  font-size: 1rem;
  max-width: 720px;
}

.hd-header-side {
  background: rgba(255, 255, 255, 0.88);
  border: 1px solid #e5e7eb;
  border-radius: 24px;
  padding: 22px;
  box-shadow: 0 14px 32px rgba(15, 23, 42, 0.06);
}

.side-icon {
  width: 58px;
  height: 58px;
  border-radius: 18px;
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  color: white;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.35rem;
  box-shadow: 0 12px 24px rgba(37, 99, 235, 0.26);
}
</style>
