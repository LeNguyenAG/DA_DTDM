import { createRouter, createWebHistory } from "vue-router";

import HomeView from "../views/HomeView.vue";
import LoginView from "../views/LoginView.vue";
import PhongListView from "../views/PhongListView.vue";
import AdminDashboardView from "../views/AdminDashboardView.vue";
import SinhVienListView from "../views/SinhVienListView.vue";
import HopDongListView from "../views/HopDongListView.vue";
import HoaDonListView from "../views/HoaDonListView.vue";
import TaiKhoanListView from "../views/TaiKhoanListView.vue";
import StudentPortalLoginView from "../views/StudentPortalLoginView.vue";
import StudentPortalHomeView from "../views/StudentPortalHomeView.vue";
import GuestRoomDetailView from "../views/GuestRoomDetailView.vue";

function getStoredUser() {
  const rawUser = localStorage.getItem("user");

  if (!rawUser || rawUser === "undefined" || rawUser === "null") {
    return null;
  }

  try {
    return JSON.parse(rawUser);
  } catch (error) {
    console.error("Lỗi đọc user từ localStorage:", error);
    localStorage.removeItem("user");
    return null;
  }
}

const routes = [
  {
    path: "/",
    name: "home",
    component: HomeView,
  },

  {
    path: "/login",
    name: "login",
    component: LoginView,
  },

  {
    path: "/student-login",
    name: "student-login",
    component: StudentPortalLoginView,
  },

  {
    path: "/phong/:id",
    name: "guest-room-detail",
    component: GuestRoomDetailView,
  },

  {
    path: "/admin",
    name: "admin",
    component: AdminDashboardView,
    meta: { requiresAuth: true, role: "admin" },
  },

  {
    path: "/student",
    name: "student",
    component: StudentPortalHomeView,
    meta: { requiresAuth: true, role: "sinhvien" },
  },

  {
    path: "/phong",
    name: "phong",
    component: PhongListView,
    meta: { requiresAuth: true, role: "admin" },
  },

  {
    path: "/sinhvien",
    name: "sinhvien",
    component: SinhVienListView,
    meta: { requiresAuth: true, role: "admin" },
  },

  {
    path: "/hopdong",
    name: "hopdong",
    component: HopDongListView,
    meta: { requiresAuth: true, role: "admin" },
  },

  {
    path: "/hoadon",
    name: "hoadon",
    component: HoaDonListView,
    meta: { requiresAuth: true, role: "admin" },
  },

  {
    path: "/taikhoan",
    name: "taikhoan",
    component: TaiKhoanListView,
    meta: { requiresAuth: true, role: "admin" },
  },

  {
    path: "/:pathMatch(.*)*",
    redirect: "/",
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  const user = getStoredUser();
  const role = String(user?.vai_tro || "")
    .trim()
    .toLowerCase();

  const isStudentRole = role === "sinhvien" || role === "sinh_vien";
  const isAdminRole = role === "admin";

  if (to.meta.requiresAuth) {
    if (!user) {
      if (to.meta.role === "sinhvien") {
        return next("/student-login");
      }
      return next("/login");
    }

    if (to.meta.role === "admin" && !isAdminRole) {
      if (isStudentRole) {
        return next("/student");
      }
      return next("/");
    }

    if (to.meta.role === "sinhvien" && !isStudentRole) {
      if (isAdminRole) {
        return next("/admin");
      }
      return next("/");
    }
  }

  if (to.path === "/login" && user) {
    if (isAdminRole) {
      return next("/admin");
    }
    if (isStudentRole) {
      return next("/student");
    }
  }

  if (to.path === "/student-login" && user) {
    if (isStudentRole) {
      return next("/student");
    }
    if (isAdminRole) {
      return next("/admin");
    }
  }

  next();
});

export default router;
