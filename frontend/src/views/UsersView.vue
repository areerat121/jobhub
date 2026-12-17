<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';
import { useAuthStore } from '../stores/auth';

const auth = useAuthStore();
const router = useRouter();
const users = ref([]);
const jobsCount = ref(0);
const appsCount = ref(0);
const search = ref('');
const loading = ref(false);

const fetchUsers = async () => {
  loading.value = true;
  try {
    const res = await axios.get('http://localhost:5090/api/users', {
      headers: { Authorization: `Bearer ${auth.token}` }
    });
    users.value = res.data;
  } catch (err) {
    alert(err.response?.data?.message || 'ไม่สามารถโหลดข้อมูลผู้ใช้งานได้');
  } finally {
    loading.value = false;
  }
};

const fetchCounts = async () => {
  try {
    const [jobsRes, appsRes] = await Promise.all([
      axios.get('http://localhost:5090/api/jobs', {
        headers: { Authorization: `Bearer ${auth.token}` }
      }),
      axios.get('http://localhost:5090/api/applications', {
        headers: { Authorization: `Bearer ${auth.token}` }
      })
    ]);
    jobsCount.value = Array.isArray(jobsRes.data) ? jobsRes.data.length : 0;
    appsCount.value = Array.isArray(appsRes.data) ? appsRes.data.length : 0;
  } catch (err) {
    // ignore summary count errors
  }
};

const updateRole = async (user, newRole) => {
  if (user.role === newRole) return;
  try {
    await axios.put(
      `http://localhost:5090/api/users/${user.id}/role`,
      { role: newRole },
      { headers: { Authorization: `Bearer ${auth.token}` } }
    );
    user.role = newRole;
    alert(`เปลี่ยนสิทธิ์ของ ${user.username} เป็น ${newRole} เรียบร้อยแล้ว`);
  } catch (err) {
    alert(err.response?.data?.message || 'เปลี่ยนสิทธิ์ไม่สำเร็จ');
    fetchUsers();
  }
};

const deleteUser = async (user) => {
  if (!confirm(`ยืนยันการลบบัญชี "${user.username}" (${user.full_name}) ใช่หรือไม่?`)) return;
  try {
    await axios.delete(`http://localhost:5090/api/users/${user.id}`, {
      headers: { Authorization: `Bearer ${auth.token}` }
    });
    users.value = users.value.filter(u => u.id !== user.id);
    alert('ลบผู้ใช้งานสำเร็จ');
  } catch (err) {
    alert(err.response?.data?.message || 'ลบผู้ใช้งานไม่สำเร็จ');
  }
};

const logout = () => {
  if (typeof auth.logout === 'function') {
    auth.logout();
  } else {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
  router.push('/login');
};

const filteredUsers = computed(() => {
  const q = search.value.toLowerCase();
  return users.value.filter(
    u =>
      u.username.toLowerCase().includes(q) ||
      u.full_name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q)
  );
});

const superAdminCount = computed(() => users.value.filter(u => u.role === 'SuperAdmin').length);
const adminStaffCount = computed(() => users.value.filter(u => u.role === 'Admin' || u.role === 'staff').length);
const customerCount = computed(() => users.value.filter(u => u.role === 'customer').length);

const roleBadgeStyle = (role) => {
  switch (role) {
    case 'SuperAdmin':
      return 'background-color: #fee2e2; color: #b91c1c; border: 1px solid #fecaca;';
    case 'Admin':
      return 'background-color: #fef3c7; color: #b45309; border: 1px solid #fde68a;';
    case 'staff':
      return 'background-color: #dbeafe; color: #1d4ed8; border: 1px solid #bfdbfe;';
    default:
      return 'background-color: #f1f5f9; color: #475569; border: 1px solid #e2e8f0;';
  }
};

onMounted(() => {
  fetchUsers();
  fetchCounts();
});
</script>

<template>
  <div class="d-flex min-vh-100" style="background-color: #e8f0fe; color: #0f172a;">
    <!-- Deep Royal Blue Left Sidebar (Exact match with DashboardView) -->
    <aside class="d-none d-lg-flex flex-column justify-content-between p-3" style="width: 255px; flex-shrink: 0; background: linear-gradient(180deg, #1e3a8a 0%, #172554 100%); color: #ffffff; box-shadow: 4px 0 15px rgba(15, 23, 42, 0.08);">
      <div>
        <!-- Brand Header -->
        <div class="d-flex align-items-center gap-2 px-2 py-2 mb-4">
          <div class="rounded-3 d-flex align-items-center justify-content-center shadow-sm" style="width: 36px; height: 36px; background-color: #3b82f6; color: #ffffff;">
            <i class="bi bi-briefcase-fill"></i>
          </div>
          <div>
            <div class="fw-bold text-white" style="font-size: 1.08rem; letter-spacing: -0.01em;">JobHub</div>
            <div style="font-size: 0.72rem; color: #93c5fd; font-weight: 500;">ระบบจัดการหลังบ้าน</div>
          </div>
        </div>

        <div class="fw-semibold px-2 mb-2" style="font-size: 0.72rem; color: #93c5fd; letter-spacing: 0.05em;">เมนูจัดการ</div>
        <nav class="nav flex-column gap-1">
          <router-link
            to="/dashboard"
            class="btn text-start d-flex align-items-center gap-2 px-3 py-2 rounded-3 border-0 text-decoration-none"
            style="color: #dbeafe; background: transparent; font-weight: 500;"
          >
            <i class="bi bi-grid-fill"></i>
            <span>ภาพรวมระบบ</span>
          </router-link>

          <router-link
            to="/dashboard"
            class="btn text-start d-flex align-items-center justify-content-between px-3 py-2 rounded-3 border-0 text-decoration-none"
            style="color: #dbeafe; background: transparent; font-weight: 500;"
          >
            <span class="text-nowrap"><i class="bi bi-briefcase-fill me-2"></i>ประกาศรับสมัครงาน</span>
            <span class="badge rounded-pill" style="background-color: rgba(255,255,255,0.15); color: #ffffff;">{{ jobsCount }}</span>
          </router-link>

          <router-link
            to="/dashboard"
            class="btn text-start d-flex align-items-center justify-content-between px-3 py-2 rounded-3 border-0 text-decoration-none"
            style="color: #dbeafe; background: transparent; font-weight: 500;"
          >
            <span><i class="bi bi-file-earmark-text-fill me-2"></i>ใบสมัครงาน</span>
            <span class="badge rounded-pill" style="background-color: rgba(255,255,255,0.15); color: #ffffff;">{{ appsCount }}</span>
          </router-link>

          <div class="fw-semibold px-2 mb-2 mt-4" style="font-size: 0.72rem; color: #93c5fd; letter-spacing: 0.05em;">ผู้ดูแลระบบ</div>
          <router-link
            to="/users"
            class="btn text-start d-flex align-items-center justify-content-between px-3 py-2 rounded-3 border-0 text-decoration-none"
            style="background-color: #2563eb; color: #ffffff; font-weight: 600; box-shadow: 0 4px 12px rgba(37, 99, 235, 0.35);"
          >
            <span><i class="bi bi-people-fill me-2"></i>จัดการผู้ใช้งาน</span>
            <span class="badge rounded-pill" style="background-color: #ffffff; color: #1d4ed8;">{{ users.length }}</span>
          </router-link>

          <router-link
            to="/"
            class="btn text-start d-flex align-items-center px-3 py-2 rounded-3 text-decoration-none"
            style="color: #dbeafe; font-weight: 500;"
          >
            <i class="bi bi-box-arrow-up-right me-2"></i>ไปหน้าเว็บหางาน
          </router-link>
        </nav>
      </div>

      <!-- User & Logout Footer (Exact match with DashboardView) -->
      <div class="pt-3" style="border-top: 1px solid rgba(255, 255, 255, 0.15);">
        <div class="d-flex align-items-center justify-content-between px-2 py-2 rounded-3" style="background-color: rgba(255, 255, 255, 0.1); border: 1px solid rgba(255, 255, 255, 0.15);">
          <div class="d-flex align-items-center gap-2">
            <div class="rounded-circle d-flex align-items-center justify-content-center text-white" style="width: 32px; height: 32px; background-color: #3b82f6;">
              <i class="bi bi-person-fill"></i>
            </div>
            <div>
              <div class="fw-semibold text-white" style="font-size: 0.82rem;">ผู้ดูแลระบบ</div>
              <div style="font-size: 0.7rem; color: #93c5fd; font-weight: 500;">{{ auth.user?.role || 'SuperAdmin' }}</div>
            </div>
          </div>
          <button @click="logout" class="btn btn-sm rounded-3 border-0" style="background-color: rgba(239, 68, 68, 0.2); color: #fca5a5;" title="ออกจากระบบ">
            <i class="bi bi-box-arrow-right"></i>
          </button>
        </div>
      </div>
    </aside>

    <!-- Main Workspace (Rich Soft Blue #e8f0fe) -->
    <main class="flex-grow-1 p-4 p-lg-5" style="overflow-x: hidden;">
      <div class="container-fluid px-0" style="max-width: 1180px;">
        <!-- Page Header -->
        <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4 pb-2">
          <div>
            <h4 class="fw-bold mb-1" style="color: #1e3a8a; letter-spacing: -0.02em;">
              จัดการผู้ใช้งานและสิทธิ์
            </h4>
            <p class="small mb-0" style="color: #475569;">
              กำหนดสิทธิ์การเข้าถึงระบบสำหรับ SuperAdmin, Admin, staff และ customer
            </p>
          </div>

          <div class="d-flex align-items-center gap-2 d-lg-none">
            <router-link to="/dashboard" class="btn btn-sm bg-white rounded-3 px-3 py-2 shadow-sm fw-semibold" style="color: #1e3a8a; border: 1px solid #bfdbfe;">
              <i class="bi bi-arrow-left me-1"></i>กลับหน้า Dashboard
            </router-link>
          </div>
        </div>

        <!-- Summary Cards (4 cards matching Dashboard) -->
        <div class="row g-3 mb-4">
          <div class="col-6 col-xl-3">
            <div class="bg-white p-4 rounded-4 border shadow-sm h-100" style="border-color: #bfdbfe !important;">
              <div class="d-flex align-items-center justify-content-between mb-2">
                <span class="small fw-semibold" style="color: #475569;">ผู้ใช้งานทั้งหมด</span>
                <span class="rounded-3 d-flex align-items-center justify-content-center" style="width: 34px; height: 34px; background-color: #dbeafe; color: #1d4ed8;">
                  <i class="bi bi-people-fill"></i>
                </span>
              </div>
              <div class="d-flex align-items-baseline gap-2">
                <span class="fs-3 fw-bold" style="color: #1e3a8a;">{{ users.length }}</span>
                <span class="small" style="color: #64748b;">บัญชี</span>
              </div>
            </div>
          </div>

          <div class="col-6 col-xl-3">
            <div class="bg-white p-4 rounded-4 border shadow-sm h-100" style="border-color: #bfdbfe !important;">
              <div class="d-flex align-items-center justify-content-between mb-2">
                <span class="small fw-semibold" style="color: #475569;">SuperAdmin</span>
                <span class="rounded-3 d-flex align-items-center justify-content-center" style="width: 34px; height: 34px; background-color: #fee2e2; color: #b91c1c;">
                  <i class="bi bi-shield-lock-fill"></i>
                </span>
              </div>
              <div class="d-flex align-items-baseline gap-2">
                <span class="fs-3 fw-bold" style="color: #1e3a8a;">{{ superAdminCount }}</span>
                <span class="small" style="color: #64748b;">บัญชี</span>
              </div>
            </div>
          </div>

          <div class="col-6 col-xl-3">
            <div class="bg-white p-4 rounded-4 border shadow-sm h-100" style="border-color: #bfdbfe !important;">
              <div class="d-flex align-items-center justify-content-between mb-2">
                <span class="small fw-semibold" style="color: #475569;">Admin / Staff</span>
                <span class="rounded-3 d-flex align-items-center justify-content-center" style="width: 34px; height: 34px; background-color: #fef3c7; color: #b45309;">
                  <i class="bi bi-person-badge-fill"></i>
                </span>
              </div>
              <div class="d-flex align-items-baseline gap-2">
                <span class="fs-3 fw-bold" style="color: #1e3a8a;">{{ adminStaffCount }}</span>
                <span class="small" style="color: #64748b;">บัญชี</span>
              </div>
            </div>
          </div>

          <div class="col-6 col-xl-3">
            <div class="bg-white p-4 rounded-4 border shadow-sm h-100" style="border-color: #bfdbfe !important;">
              <div class="d-flex align-items-center justify-content-between mb-2">
                <span class="small fw-semibold" style="color: #475569;">ผู้ใช้งานทั่วไป</span>
                <span class="rounded-3 d-flex align-items-center justify-content-center" style="width: 34px; height: 34px; background-color: #e0e7ff; color: #3730a3;">
                  <i class="bi bi-person-fill"></i>
                </span>
              </div>
              <div class="d-flex align-items-baseline gap-2">
                <span class="fs-3 fw-bold" style="color: #1e3a8a;">{{ customerCount }}</span>
                <span class="small" style="color: #64748b;">บัญชี</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Search Card -->
        <div class="bg-white p-3 rounded-4 border shadow-sm mb-3" style="border-color: #bfdbfe !important;">
          <div class="row g-2 align-items-center">
            <div class="col-md-5">
              <div class="input-group">
                <span class="input-group-text bg-white border-end-0 rounded-start-3" style="border-color: #bfdbfe; color: #3b82f6;">
                  <i class="bi bi-search"></i>
                </span>
                <input
                  v-model="search"
                  type="text"
                  class="form-control border-start-0 rounded-end-3 ps-0"
                  style="border-color: #bfdbfe;"
                  placeholder="ค้นหาชื่อ, Username หรืออีเมล..."
                >
              </div>
            </div>
          </div>
        </div>

        <!-- Users Table Card -->
        <div class="card border rounded-4 shadow-sm overflow-hidden" style="border-color: #bfdbfe !important;">
          <div class="table-responsive">
            <table class="table table-hover align-middle mb-0">
              <thead style="background-color: #eff6ff;">
                <tr style="color: #1e3a8a; font-size: 0.85rem;">
                  <th class="ps-4 py-3 border-bottom" style="border-color: #bfdbfe !important;">ID</th>
                  <th class="py-3 border-bottom" style="border-color: #bfdbfe !important;">ชื่อ-นามสกุล</th>
                  <th class="py-3 border-bottom" style="border-color: #bfdbfe !important;">Username</th>
                  <th class="py-3 border-bottom" style="border-color: #bfdbfe !important;">อีเมล</th>
                  <th class="py-3 border-bottom" style="border-color: #bfdbfe !important;">สิทธิ์ปัจจุบัน</th>
                  <th class="py-3 border-bottom" style="border-color: #bfdbfe !important;">เปลี่ยนระดับสิทธิ์</th>
                  <th class="text-end pe-4 py-3 border-bottom" style="border-color: #bfdbfe !important;">จัดการ</th>
                </tr>
              </thead>
              <tbody class="bg-white">
                <tr v-if="loading">
                  <td colspan="7" class="text-center py-5 text-muted">กำลังโหลดข้อมูล...</td>
                </tr>
                <tr v-for="u in filteredUsers" :key="u.id">
                  <td class="ps-4 fw-bold" style="color: #1e3a8a;">#{{ u.id }}</td>
                  <td class="fw-semibold" style="color: #0f172a;">{{ u.full_name }}</td>
                  <td>
                    <span
                      class="px-2 py-1 rounded-2 fw-semibold"
                      style="background-color: #eff6ff; color: #1d4ed8; font-size: 0.85rem;"
                    >
                      {{ u.username }}
                    </span>
                  </td>
                  <td style="color: #475569;">{{ u.email }}</td>
                  <td>
                    <span
                      class="badge rounded-pill px-3 py-1 fw-semibold"
                      :style="roleBadgeStyle(u.role)"
                    >
                      {{ u.role }}
                    </span>
                  </td>
                  <td style="width: 190px;">
                    <select
                      class="form-select form-select-sm rounded-3"
                      style="border-color: #bfdbfe;"
                      :value="u.role"
                      :disabled="u.id === auth.user?.id"
                      @change="updateRole(u, $event.target.value)"
                    >
                      <option value="SuperAdmin">SuperAdmin</option>
                      <option value="Admin">Admin</option>
                      <option value="staff">staff</option>
                      <option value="customer">customer</option>
                    </select>
                  </td>
                  <td class="text-end pe-4">
                    <button
                      class="btn btn-sm btn-outline-danger rounded-3 px-3"
                      :disabled="u.id === auth.user?.id"
                      @click="deleteUser(u)"
                    >
                      <i class="bi bi-trash me-1"></i>ลบ
                    </button>
                  </td>
                </tr>
                <tr v-if="!loading && filteredUsers.length === 0">
                  <td colspan="7" class="text-center py-5 text-muted">ไม่พบข้อมูลผู้ใช้งาน</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>