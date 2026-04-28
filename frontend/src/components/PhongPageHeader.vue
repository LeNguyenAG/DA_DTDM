<template>
  <div class="soft-card p-4">
    <div class="row align-items-center g-4">
      <div class="col-lg-8">
        <span class="badge-soft">
          <i class="bi bi-door-open-fill me-2"></i>
          Module quản lý phòng
        </span>

        <h2 class="fw-bold mt-3 mb-2">
          Quản lý phòng trọ theo cách hiện đại, trực quan và dễ thao tác
        </h2>

        <p class="text-muted mb-0">
          Theo dõi trạng thái phòng, sức chứa, số người hiện tại và cập nhật
          thông tin phòng nhanh chóng trong cùng một giao diện.
        </p>
      </div>

      <div class="col-lg-4 text-lg-end">
        <button
          class="btn btn-primary rounded-pill px-4 py-2"
          @click="$emit('add-new')"
        >
          <i class="bi bi-plus-circle me-2"></i>
          Thêm phòng mới
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "PhongPageHeader",
};
</script>
