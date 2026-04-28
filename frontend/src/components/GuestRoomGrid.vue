<template>
  <section id="danhsach" class="room-grid-section-full">
    <div class="section-title-wrap">
      <h3 class="fw-bold mb-2">Danh sách phòng nổi bật</h3>
      <p class="text-muted mb-0">
        Hiện có {{ rooms.length }} phòng phù hợp với bộ lọc hiện tại.
      </p>
    </div>

    <div v-if="rooms.length" class="room-grid-full mt-4">
      <GuestRoomCard v-for="room in rooms" :key="room.ma_phong" :room="room" />
    </div>

    <div v-else class="empty-card-full mt-4">
      <div class="empty-icon">
        <i class="bi bi-search-heart"></i>
      </div>
      <h4 class="fw-bold mt-3">Không tìm thấy phòng phù hợp</h4>
      <p class="text-muted mb-0">
        Hãy thử đổi bộ lọc để xem thêm lựa chọn khác.
      </p>
    </div>
  </section>
</template>

<script>
import GuestRoomCard from "./GuestRoomCard.vue";

export default {
  name: "GuestRoomGrid",
  components: {
    GuestRoomCard,
  },
  props: {
    rooms: {
      type: Array,
      default: () => [],
    },
  },
};
</script>

<style scoped>
.room-grid-section-full {
  width: 100%;
}

.room-grid-full {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.empty-card-full {
  background: linear-gradient(180deg, #ffffff, #f8fafc);
  border: 1px dashed #cbd5e1;
  border-radius: 30px;
  padding: 50px 24px;
  text-align: center;
}

.empty-icon {
  width: 72px;
  height: 72px;
  border-radius: 22px;
  background: linear-gradient(135deg, #eff6ff, #dbeafe);
  color: #2563eb;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.7rem;
}

/* Tablet */
@media (max-width: 1199px) {
  .room-grid-full {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Mobile */
@media (max-width: 767px) {
  .room-grid-full {
    grid-template-columns: 1fr;
  }
}
</style>
