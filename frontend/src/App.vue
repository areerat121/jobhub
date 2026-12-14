<script setup>
import { useAuthStore } from './stores/auth';
import { useRouter } from 'vue-router';

const auth = useAuthStore();
const router = useRouter();

const handleLogout = () => {
  auth.logout();
  router.push('/login');
};
</script>

<template>
  <div class="d-flex flex-column min-vh-100" style="background-color: #f8fafc; color: #0f172a;">
    <!-- Seamless Light Glass Navbar -->
    <nav v-if="$route.path !== '/dashboard' && $route.path !== '/users'" class="navbar navbar-expand-lg sticky-top py-3" style="background: rgba(255, 255, 255, 0.85); backdrop-filter: blur(12px); border-bottom: 1px solid #e2e8f0;">
      <div class="container">
        <div class="d-flex align-items-center gap-4">
          <router-link class="navbar-brand fw-bold fs-4 d-flex align-items-center me-0" to="/" style="letter-spacing: -0.5px;">
            <span class="d-inline-flex align-items-center justify-content-center rounded-3 me-2 shadow-sm" style="background: #2563eb; width: 36px; height: 36px;">
              <i class="bi bi-briefcase-fill text-white fs-5"></i>
            </span>
            <span style="color: #0f172a;">Job<span style="color: #2563eb;">Hub</span></span>
          </router-link>

          <div class="d-flex align-items-center gap-1">
            <router-link to="/" class="nav-item-link px-3 py-2 rounded-pill text-decoration-none small fw-medium">
              หน้าแรก
            </router-link>
            <router-link
              v-if="auth.user?.role === 'customer'"
              to="/my-applications"
              class="nav-item-link px-3 py-2 rounded-pill text-decoration-none small fw-medium"
            >
              ประวัติการสมัครงาน
            </router-link>
            <router-link
              v-if="['SuperAdmin', 'Admin', 'staff'].includes(auth.user?.role)"
              to="/dashboard"
              class="nav-item-link px-3 py-2 rounded-pill text-decoration-none small fw-medium"
            >
              จัดการประกาศงาน & ผู้สมัคร
            </router-link>
            <router-link
              v-if="auth.user?.role === 'SuperAdmin'"
              to="/users"
              class="nav-item-link px-3 py-2 rounded-pill text-decoration-none small fw-medium"
            >
              จัดการผู้ใช้งาน
            </router-link>
          </div>
        </div>

        <div class="ms-auto d-flex align-items-center gap-2">
          <template v-if="auth.token">
            <div class="d-flex align-items-center gap-2 px-3 rounded-pill bg-white border" style="height: 38px; border-color: #e2e8f0 !important;">
              <i class="bi bi-person-circle text-primary"></i>
              <span class="small fw-semibold text-dark">{{ auth.user?.full_name }}</span>
              <span class="badge rounded-pill bg-primary-subtle text-primary" style="font-size: 0.7rem;">
                {{ auth.user?.role }}
              </span>
            </div>

            <button
              @click="handleLogout"
              class="btn btn-sm btn-outline-danger rounded-pill px-3 fw-medium d-inline-flex align-items-center gap-1"
              style="height: 38px;"
            >
              <i class="bi bi-box-arrow-right"></i> ออกจากระบบ
            </button>
          </template>

          <template v-else>
            <router-link
              to="/login"
              class="btn btn-primary rounded-pill px-4 fw-semibold d-inline-flex align-items-center shadow-sm"
              style="height: 38px; background: #2563eb; border: none;"
            >
              เข้าสู่ระบบ / สมัครสมาชิก
            </router-link>
          </template>
        </div>
      </div>
    </nav>

    <main class="flex-grow-1">
      <router-view />
    </main>

    <footer class="mt-5 pt-5 pb-4 text-white" style="background: #0f172a;">
      <div class="container">
        <div class="row g-4 pb-4 border-bottom border-secondary border-opacity-25">
          <div class="col-md-6">
            <div class="d-flex align-items-center mb-2">
              <span class="d-inline-flex align-items-center justify-content-center rounded-3 me-2" style="background: #2563eb; width: 32px; height: 32px;">
                <i class="bi bi-briefcase-fill text-white"></i>
              </span>
              <span class="fw-bold fs-5">Job<span style="color: #60a5fa;">Hub</span> Sakon Nakhon</span>
            </div>
            <p class="small text-secondary mb-0" style="max-width: 440px;">
              ศูนย์รวมประกาศรับสมัครงานประจำ พาร์ทไทม์ และสหกิจศึกษา/ฝึกงาน สำหรับนักศึกษาและคนหางานในจังหวัดสกลนครและทั่วประเทศ
            </p>
          </div>
          <div class="col-md-3">
            <div class="fw-semibold small mb-2 text-light">หมวดหมู่งาน</div>
            <ul class="list-unstyled small text-secondary mb-0 d-flex flex-column gap-1">
              <li><router-link to="/" class="text-decoration-none text-secondary">ตำแหน่งงานทั้งหมด</router-link></li>
              <li><router-link to="/my-applications" class="text-decoration-none text-secondary">ติดตามสถานะใบสมัคร</router-link></li>
            </ul>
          </div>
          <div class="col-md-3">
            <div class="fw-semibold small mb-2 text-light">ติดต่อสอบถาม</div>
            <div class="small text-secondary">
              <div><i class="bi bi-geo-alt me-1 text-primary"></i> อ.เมือง จ.สกลนคร 47000</div>
              <div class="mt-1"><i class="bi bi-envelope me-1 text-primary"></i> support@jobhub-sakon.local</div>
            </div>
          </div>
        </div>
        <div class="d-flex flex-wrap justify-content-between align-items-center pt-3 small text-secondary">
          <div>© 2026 JobHub Platform. สงวนลิขสิทธิ์</div>
          <div>ระบบรับสมัครงานและคัดกรองผู้สมัครออนไลน์</div>
        </div>
      </div>
    </footer>
  </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Prompt:wght@300;400;500;600;700&display=swap');

body, button, input, select, textarea {
  font-family: 'Prompt', -apple-system, BlinkMacSystemFont, sans-serif !important;
}

.nav-item-link {
  color: #475569;
  transition: all 0.15s ease;
}
.nav-item-link:hover {
  color: #0f172a;
  background: #f1f5f9;
}
.nav-item-link.router-link-active {
  color: #2563eb;
  background: #eff6ff;
  font-weight: 600 !important;
}
</style>