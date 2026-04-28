<template>
  <section class="room-gallery-section">
    <div class="gallery-main">
      <img :src="currentImage" alt="Ảnh phòng" class="main-image" />
    </div>

    <div class="thumb-grid mt-3">
      <button
        v-for="(img, index) in images"
        :key="index"
        class="thumb-btn"
        :class="{ active: currentIndex === index }"
        @click="currentIndex = index"
      >
        <img :src="img" alt="Ảnh nhỏ" class="thumb-image" />
      </button>
    </div>
  </section>
</template>

<script>
export default {
  name: "RoomDetailGallery",
  props: {
    images: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      currentIndex: 0,
    };
  },
  computed: {
    currentImage() {
      return this.images[this.currentIndex] || "";
    },
  },
};
</script>

<style scoped>
.room-gallery-section {
  width: 100%;
  background: linear-gradient(180deg, #ffffff, #f8fafc);
  border: 1px solid #e5e7eb;
  border-radius: 30px;
  padding: 24px;
  box-shadow: 0 16px 36px rgba(15, 23, 42, 0.05);
}

.gallery-main {
  width: 100%;
  border-radius: 24px;
  overflow: hidden;
  background: #f8fafc;
}

.main-image {
  width: 100%;
  height: 520px;
  object-fit: cover;
  display: block;
}

.thumb-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
}

.thumb-btn {
  padding: 0;
  border: 2px solid transparent;
  border-radius: 18px;
  overflow: hidden;
  background: white;
  transition: all 0.2s ease;
}

.thumb-btn.active {
  border-color: #60a5fa;
}

.thumb-image {
  width: 100%;
  height: 120px;
  object-fit: cover;
  display: block;
}

@media (max-width: 767px) {
  .main-image {
    height: 300px;
  }

  .thumb-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .thumb-image {
    height: 90px;
  }
}
</style>
