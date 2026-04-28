<template>
  <section id="timphong" class="filter-section">
    <div class="filter-header">
      <div>
        <h2 class="filter-title">Bộ lọc tìm phòng</h2>
        <p class="filter-subtitle">
          Chỉ giữ các lựa chọn thật sự cần thiết để tìm nhanh hơn.
        </p>
      </div>

      <button class="btn-reset-filter" type="button" @click="$emit('reset')">
        <i class="bi bi-arrow-counterclockwise me-2"></i>
        Đặt lại bộ lọc
      </button>
    </div>

    <div class="filter-panel">
      <div class="filter-grid">
        <div class="filter-item filter-search">
          <label class="filter-label">Tìm kiếm phòng</label>
          <div class="input-wrap">
            <i class="bi bi-search"></i>
            <input
              :value="filters.keyword"
              @input="updateField('keyword', $event.target.value)"
              type="text"
              class="form-control filter-input"
              placeholder="Tên phòng, loại phòng..."
            />
          </div>
        </div>

        <div class="filter-item">
          <label class="filter-label">Trạng thái phòng</label>
          <select
            :value="filters.status"
            @change="updateField('status', $event.target.value)"
            class="form-select filter-input"
          >
            <option value="tat_ca">Tất cả</option>
            <option value="trong">Phòng trống</option>
            <option value="con_cho">Còn chỗ</option>
            <option value="day">Đã đầy</option>
          </select>
        </div>

        <div class="filter-item">
          <label class="filter-label">Mức giá</label>
          <select
            :value="filters.price"
            @change="updateField('price', $event.target.value)"
            class="form-select filter-input"
          >
            <option value="tat_ca">Tất cả</option>
            <option value="duoi_2tr">Dưới 2 triệu</option>
            <option value="tren_2tr">Trên 2 triệu</option>
          </select>
        </div>

        <div class="filter-item">
          <label class="filter-label">Sức chứa</label>
          <select
            :value="filters.capacity"
            @change="updateField('capacity', $event.target.value)"
            class="form-select filter-input"
          >
            <option value="tat_ca">Tất cả</option>
            <option value="1">1 người</option>
            <option value="2">2 người</option>
            <option value="3">3 người trở lên</option>
          </select>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "GuestFilterPanel",
  props: {
    filters: {
      type: Object,
      required: true,
    },
  },
  emits: ["update:filters", "reset"],
  methods: {
    updateField(field, value) {
      this.$emit("update:filters", {
        ...this.filters,
        [field]: value,
      });
    },
  },
};
</script>

<style scoped>
.filter-section {
  width: 100%;
  padding: 30px;
  border-radius: 30px;
  background: linear-gradient(135deg, #ffffff, #f8fbff, #fff7fb);
  border: 1px solid #e5e7eb;
  box-shadow: 0 18px 42px rgba(15, 23, 42, 0.055);
}

.filter-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 18px;
  flex-wrap: wrap;
  margin-bottom: 22px;
}

.filter-title {
  margin: 0 0 7px;
  color: #0f172a;
  font-size: 1.9rem;
  font-weight: 850;
}

.filter-subtitle {
  margin: 0;
  color: #64748b;
}

.btn-reset-filter {
  min-height: 42px;
  padding: 0 18px;
  border-radius: 999px;
  border: 1px solid #bfdbfe;
  background: #ffffff;
  color: #2563eb;
  font-weight: 700;
  transition: all 0.2s ease;
}

.btn-reset-filter:hover {
  background: #eff6ff;
  transform: translateY(-1px);
}

.filter-panel {
  padding: 18px;
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.86);
  border: 1px solid #e5e7eb;
}

.filter-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 16px;
  align-items: end;
}

.filter-item {
  min-width: 0;
}

.filter-label {
  display: block;
  margin-bottom: 9px;
  color: #0f172a;
  font-weight: 750;
}

.input-wrap {
  position: relative;
}

.input-wrap i {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: #64748b;
  font-size: 1rem;
}

.filter-input {
  min-height: 52px;
  border-radius: 16px;
  border: 1px solid #dbe4f0;
  box-shadow: none;
  transition: all 0.2s ease;
}

.input-wrap .filter-input {
  padding-left: 42px;
}

.filter-input:focus {
  border-color: #60a5fa;
  box-shadow: 0 0 0 0.22rem rgba(59, 130, 246, 0.12);
}

@media (max-width: 1199px) {
  .filter-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .filter-search {
    grid-column: span 2;
  }
}

@media (max-width: 767px) {
  .filter-section {
    padding: 22px;
  }

  .filter-grid {
    grid-template-columns: 1fr;
  }

  .filter-search {
    grid-column: span 1;
  }

  .filter-title {
    font-size: 1.55rem;
  }
}
</style>
