<template>
  <div class="guest-page">
    <GuestTopbar />

    <div class="guest-shell">
      <GuestHeroSection />

      <div class="section-gap">
        <GuestStatsStrip
          :tongPhong="danhSachPhong.length"
          :phongTrong="soPhongTrong"
          :phongConCho="soPhongConCho"
        />
      </div>

      <div class="section-gap">
        <GuestFilterPanel
          :filters="filters"
          @update:filters="filters = $event"
          @reset="resetFilters"
        />
      </div>

      <div class="section-gap">
        <GuestRoomGrid :rooms="filteredRooms" />
      </div>

      <div class="section-gap">
        <GuestBenefitsSection />
      </div>

      <div class="section-gap">
        <GuestQuickChatSection />
      </div>
    </div>

    <div class="footer-wrap">
      <GuestFooter />
    </div>
  </div>
</template>

<script>
import axios from "axios";
import GuestTopbar from "../components/GuestTopbar.vue";
import GuestHeroSection from "../components/GuestHeroSection.vue";
import GuestStatsStrip from "../components/GuestStatsStrip.vue";
import GuestFilterPanel from "../components/GuestFilterPanel.vue";
import GuestRoomGrid from "../components/GuestRoomGrid.vue";
import GuestBenefitsSection from "../components/GuestBenefitsSection.vue";
import GuestQuickChatSection from "../components/GuestQuickChatSection.vue";
import GuestFooter from "../components/GuestFooter.vue";

export default {
  name: "HomeView",
  components: {
    GuestTopbar,
    GuestHeroSection,
    GuestStatsStrip,
    GuestFilterPanel,
    GuestRoomGrid,
    GuestBenefitsSection,
    GuestQuickChatSection,
    GuestFooter,
  },
  data() {
    return {
      danhSachPhong: [],
      filters: {
        keyword: "",
        status: "tat_ca",
        price: "tat_ca",
        capacity: "tat_ca",
      },
    };
  },
  computed: {
    soPhongTrong() {
      return this.danhSachPhong.filter((p) => p.trang_thai === "trong").length;
    },
    soPhongConCho() {
      return this.danhSachPhong.filter((p) => p.trang_thai === "con_cho")
        .length;
    },
    filteredRooms() {
      let data = [...this.danhSachPhong];

      const keyword = this.filters.keyword.trim().toLowerCase();
      if (keyword) {
        data = data.filter(
          (room) =>
            String(room.ten_phong || "")
              .toLowerCase()
              .includes(keyword) ||
            String(room.loai_phong || "")
              .toLowerCase()
              .includes(keyword),
        );
      }

      if (this.filters.status !== "tat_ca") {
        data = data.filter((room) => room.trang_thai === this.filters.status);
      }

      if (this.filters.price !== "tat_ca") {
        data = data.filter((room) => {
          const gia = Number(room.gia_phong || 0);
          if (this.filters.price === "duoi_2tr") return gia < 2000000;
          if (this.filters.price === "tren_2tr") return gia >= 2000000;
          return true;
        });
      }

      if (this.filters.capacity !== "tat_ca") {
        data = data.filter((room) => {
          const sc = Number(room.suc_chua || 0);
          if (this.filters.capacity === "1") return sc === 1;
          if (this.filters.capacity === "2") return sc === 2;
          if (this.filters.capacity === "3") return sc >= 3;
          return true;
        });
      }

      return data;
    },
  },
  methods: {
    async fetchPhong() {
      try {
        const response = await axios.get("http://localhost:3000/api/phong");
        this.danhSachPhong = response.data || [];
      } catch (error) {
        console.error("Lỗi tải danh sách phòng:", error);
      }
    },
    resetFilters() {
      this.filters = {
        keyword: "",
        status: "tat_ca",
        price: "tat_ca",
        capacity: "tat_ca",
      };
    },
  },
  mounted() {
    this.fetchPhong();
  },
};
</script>

<style scoped>
.guest-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #ffffff, #f8fbff, #fdf2f8);
}

.guest-shell {
  width: 100%;
  padding: 22px 28px 40px;
}

.section-gap {
  margin-top: 28px;
}

.footer-wrap {
  margin-top: 32px;
}
</style>
