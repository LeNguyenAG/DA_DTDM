<template>
  <div class="student-portal-layout">
    <StudentSidebar />

    <main class="student-main">
      <div class="container-fluid p-4 p-lg-4">
        <StudentTopbar title="Student Portal" @logout="logout" />

        <div id="tongquan" class="student-section mt-4">
          <StudentWelcomeHero :studentName="student?.ho_ten" />
        </div>

        <section id="canhan" class="student-section mt-4">
          <div class="section-shell">
            <div class="section-head">
              <div class="section-icon gradient-blue">
                <i class="bi bi-person-vcard-fill"></i>
              </div>
              <div>
                <h3 class="section-title">Thông tin cá nhân</h3>
                <p class="section-desc">
                  Xem nhanh hồ sơ sinh viên, thông tin liên hệ và trường đang
                  theo học.
                </p>
              </div>
            </div>

            <StudentProfileCard :student="student" />
          </div>
        </section>

        <section id="phong" class="student-section mt-4">
          <div class="section-shell">
            <div class="section-head">
              <div class="section-icon gradient-green">
                <i class="bi bi-house-door-fill"></i>
              </div>
              <div>
                <h3 class="section-title">Phòng đang thuê</h3>
                <p class="section-desc">
                  Theo dõi thông tin phòng, giá thuê, loại phòng và trạng thái
                  hiện tại.
                </p>
              </div>
            </div>

            <StudentRoomCard :room="room" />
          </div>
        </section>

        <section id="hoadon" class="student-section mt-4">
          <div class="section-shell">
            <div class="section-head">
              <div class="section-icon gradient-orange">
                <i class="bi bi-receipt-cutoff"></i>
              </div>
              <div>
                <h3 class="section-title">Hóa đơn & lịch sử thanh toán</h3>
                <p class="section-desc">
                  Xem hóa đơn gần nhất và cả lịch sử những tháng trước để tiện
                  theo dõi.
                </p>
              </div>
            </div>

            <div class="section-stack">
              <StudentBillCard :bill="latestBill" />
              <StudentBillHistoryCard :bills="billHistory" />
            </div>
          </div>
        </section>

        <section id="thanhtoan" class="student-section mt-4">
          <div class="section-shell">
            <div class="section-head">
              <div class="section-icon gradient-cyan">
                <i class="bi bi-qr-code-scan"></i>
              </div>
              <div>
                <h3 class="section-title">Thanh toán bằng QR</h3>
                <p class="section-desc">
                  Quét mã để thanh toán nhanh, sao chép nội dung chuyển khoản và
                  xem hướng dẫn.
                </p>
              </div>
            </div>

            <StudentPaymentQRCard
              :qrImage="qrImage"
              :student="student"
              :bill="latestBill"
              :room="room"
            />
          </div>
        </section>

        <section id="giaitri" class="student-section mt-4">
          <div class="section-shell">
            <div class="section-head">
              <div class="section-icon gradient-purple">
                <i class="bi bi-stars"></i>
              </div>
              <div>
                <h3 class="section-title">Góc thư giãn & tiện ích nhỏ</h3>
                <p class="section-desc">
                  Vừa đủ vui mắt, vừa có ích để khu vực sinh viên bớt khô và bớt
                  trống.
                </p>
              </div>
            </div>

            <div class="section-stack">
              <StudentQuickTools />
              <StudentMiniWidget />
              <StudentChecklistCard />
            </div>
          </div>
        </section>
        <section id="doimatkhau" class="student-section mt-4">
          <div class="section-shell">
            <div class="section-head">
              <div class="section-icon gradient-blue">
                <i class="bi bi-shield-lock-fill"></i>
              </div>
              <div>
                <h3 class="section-title">Bảo mật tài khoản</h3>
                <p class="section-desc">
                  Sinh viên có thể tự đổi mật khẩu đăng nhập ngay trong khu vực
                  cá nhân.
                </p>
              </div>
            </div>

            <StudentChangePasswordCard :user="user" />
          </div>
        </section>
        <section id="timeline" class="student-section mt-4">
          <div class="section-shell">
            <div class="section-head">
              <div class="section-icon gradient-teal">
                <i class="bi bi-calendar-range-fill"></i>
              </div>
              <div>
                <h3 class="section-title">Timeline thuê trọ</h3>
                <p class="section-desc">
                  Theo dõi tiến trình hợp đồng hiện tại để biết mốc thời gian
                  bắt đầu và kết thúc.
                </p>
              </div>
            </div>

            <StudentRentalTimeline :contract="currentContract" />
          </div>
        </section>
      </div>
    </main>
  </div>
</template>

<script>
import axios from "axios";
import StudentSidebar from "../components/StudentSidebar.vue";
import StudentTopbar from "../components/StudentTopbar.vue";
import StudentWelcomeHero from "../components/StudentWelcomeHero.vue";
import StudentProfileCard from "../components/StudentProfileCard.vue";
import StudentRoomCard from "../components/StudentRoomCard.vue";
import StudentBillCard from "../components/StudentBillCard.vue";
import StudentBillHistoryCard from "../components/StudentBillHistoryCard.vue";
import StudentPaymentQRCard from "../components/StudentPaymentQRCard.vue";
import StudentMiniWidget from "../components/StudentMiniWidget.vue";
import StudentQuickTools from "../components/StudentQuickTools.vue";
import StudentRentalTimeline from "../components/StudentRentalTimeline.vue";
import StudentChecklistCard from "../components/StudentChecklistCard.vue";
import StudentChangePasswordCard from "../components/StudentChangePasswordCard.vue";
export default {
  name: "StudentPortalHomeView",
  components: {
    StudentSidebar,
    StudentTopbar,
    StudentWelcomeHero,
    StudentProfileCard,
    StudentRoomCard,
    StudentBillCard,
    StudentBillHistoryCard,
    StudentPaymentQRCard,
    StudentMiniWidget,
    StudentQuickTools,
    StudentRentalTimeline,
    StudentChecklistCard,
    StudentChangePasswordCard,
  },
  data() {
    return {
      loading: false,
      user: null,
      student: null,
      room: null,
      latestBill: null,
      billHistory: [],
      currentContract: null,
      qrImage: "/image/qr-thanh-toan.jpg",
    };
  },
  methods: {
    async loadStudentPortal() {
      this.loading = true;

      try {
        const user = JSON.parse(localStorage.getItem("user"));
        this.user = user;

        if (
          !user ||
          (user.vai_tro !== "sinhvien" && user.vai_tro !== "sinh_vien")
        ) {
          this.$router.push("/student-login");
          return;
        }

        const [svRes, hopDongRes, phongRes, hoaDonRes] = await Promise.all([
          axios.get("http://localhost:3000/api/sinhvien"),
          axios.get("http://localhost:3000/api/hopdong"),
          axios.get("http://localhost:3000/api/phong"),
          axios.get("http://localhost:3000/api/hoadon"),
        ]);

        const danhSachSinhVien = svRes.data || [];
        const danhSachHopDong = hopDongRes.data || [];
        const danhSachPhong = phongRes.data || [];
        const danhSachHoaDon = hoaDonRes.data || [];

        const student = danhSachSinhVien.find(
          (sv) => Number(sv.ma_tai_khoan) === Number(user.ma_tai_khoan),
        );

        this.student = student || null;

        if (!student) {
          this.room = null;
          this.latestBill = null;
          this.billHistory = [];
          this.currentContract = null;
          return;
        }

        const danhSachHopDongSinhVien = danhSachHopDong
          .filter(
            (hd) => Number(hd.ma_sinh_vien) === Number(student.ma_sinh_vien),
          )
          .sort((a, b) => Number(b.ma_hop_dong) - Number(a.ma_hop_dong));

        const hopDongConHieuLuc = danhSachHopDongSinhVien.find(
          (hd) => hd.trang_thai === "con_hieu_luc",
        );

        const hopDongGanNhat = hopDongConHieuLuc || danhSachHopDongSinhVien[0];

        this.currentContract = hopDongGanNhat || null;

        if (!hopDongGanNhat) {
          this.room = null;
          this.latestBill = null;
          this.billHistory = [];
          return;
        }

        const room = danhSachPhong.find(
          (p) => Number(p.ma_phong) === Number(hopDongGanNhat.ma_phong),
        );

        this.room = room || null;

        if (!room) {
          this.latestBill = null;
          this.billHistory = [];
          return;
        }

        const billsOfRoom = danhSachHoaDon
          .filter((bill) => Number(bill.ma_phong) === Number(room.ma_phong))
          .sort((a, b) => {
            if (Number(b.nam) !== Number(a.nam)) {
              return Number(b.nam) - Number(a.nam);
            }
            return Number(b.thang) - Number(a.thang);
          });

        this.latestBill = billsOfRoom[0] || null;
        this.billHistory = billsOfRoom.slice(0, 6);
      } catch (error) {
        console.error("Lỗi tải student portal:", error);
      } finally {
        this.loading = false;
      }
    },
    logout() {
      localStorage.removeItem("user");
      this.$router.push("/student-login");
    },
  },
  mounted() {
    this.loadStudentPortal();
  },
};
</script>

<style scoped>
.student-portal-layout {
  min-height: 100vh;
  display: flex;
  background:
    radial-gradient(
      circle at top left,
      rgba(59, 130, 246, 0.08),
      transparent 24%
    ),
    radial-gradient(
      circle at bottom right,
      rgba(16, 185, 129, 0.08),
      transparent 18%
    ),
    #f8fafc;
}

.student-main {
  flex: 1;
  min-width: 0;
}

.student-section {
  scroll-margin-top: 24px;
}

.section-shell {
  background:
    radial-gradient(
      circle at top right,
      rgba(59, 130, 246, 0.06),
      transparent 18%
    ),
    linear-gradient(180deg, #ffffff, #f8fbff);
  border: 1px solid #e5e7eb;
  border-radius: 30px;
  padding: 28px;
  box-shadow: 0 18px 42px rgba(15, 23, 42, 0.07);
}

.section-head {
  display: flex;
  align-items: flex-start;
  gap: 18px;
  margin-bottom: 24px;
}

.section-icon {
  width: 72px;
  height: 72px;
  border-radius: 22px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.7rem;
  flex-shrink: 0;
  box-shadow: 0 16px 30px rgba(15, 23, 42, 0.14);
}

.section-title {
  margin: 0 0 6px 0;
  font-size: 1.7rem;
  font-weight: 800;
  color: #0f172a;
}

.section-desc {
  margin: 0;
  color: #64748b;
  font-size: 1rem;
  max-width: 760px;
}

.section-stack {
  display: grid;
  gap: 24px;
}

.gradient-blue {
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
}

.gradient-green {
  background: linear-gradient(135deg, #16a34a, #15803d);
}

.gradient-orange {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.gradient-cyan {
  background: linear-gradient(135deg, #0891b2, #2563eb);
}

.gradient-purple {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.gradient-teal {
  background: linear-gradient(135deg, #0f766e, #14b8a6);
}

@media (max-width: 991px) {
  .student-portal-layout {
    flex-direction: column;
  }

  .section-shell {
    padding: 22px;
  }

  .section-icon {
    width: 60px;
    height: 60px;
    font-size: 1.45rem;
    border-radius: 18px;
  }

  .section-title {
    font-size: 1.35rem;
  }
}
</style>
