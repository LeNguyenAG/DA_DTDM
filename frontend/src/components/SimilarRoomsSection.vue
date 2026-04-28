<template>
  <section class="similar-rooms-section">
    <div class="section-head">
      <h3 class="fw-bold mb-2">Phòng tương tự</h3>
      <p class="text-muted mb-0">Một vài lựa chọn khác bạn có thể quan tâm</p>
    </div>

    <div v-if="rooms.length" class="room-grid mt-4">
      <GuestRoomCard v-for="room in rooms" :key="room.ma_phong" :room="room" />
    </div>

    <div v-else class="text-muted mt-4">
      Chưa có phòng tương tự để hiển thị.
    </div>
  </section>
</template>

<script>
import GuestRoomCard from "./GuestRoomCard.vue";

export default {
  name: "SimilarRoomsSection",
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
.similar-rooms-section {
  width: 100%;
  background: linear-gradient(180deg, #ffffff, #f8fbff);
  border: 1px solid #e5e7eb;
  border-radius: 30px;
  padding: 28px;
  box-shadow: 0 16px 36px rgba(15, 23, 42, 0.05);
}

.room-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

@media (max-width: 1199px) {
  .room-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 767px) {
  .room-grid {
    grid-template-columns: 1fr;
  }
}
</style>
