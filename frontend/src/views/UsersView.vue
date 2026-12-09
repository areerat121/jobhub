<script setup>
import { ref, computed, onMounted } from 'vue';
import axios from 'axios';
import { useAuthStore } from '../stores/auth';

const auth = useAuthStore();
const users = ref([]);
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
    alert(err.response?.data?.message || 'ไม่สามารถโหลดข้อมูลผู้ใช้ได้');
  } finally {
    loading.value = false;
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

const filteredUsers = computed(() => {
  const q = search.value.toLowerCase();
  return users.value.filter(
    u =>
      u.username.toLowerCase().includes(q) ||
      u.full_name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q)
  );
});

const roleBadgeClass = (role) => {
  switch (role) {
    case 'SuperAdmin': return 'bg-danger';
    case 'Admin': return 'bg-warning text-dark';
    case 'staff': return 'bg-info text-dark';
    default: return 'bg-secondary';
  }
};

onMounted(fetchUsers);
</script>

<template>
  <div class="container py-5">
    <router-link to="/" class="btn btn-outline-secondary btn-sm mb-4">
      <i class="bi bi-arrow-left me-1"></i>กลับหน้ารวมประกาศงาน
    </router-link>
    <div class="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
      <div>
        <h3 class="fw-bold mb-1"><i class="bi bi-people-fill text-primary me-2"></i>จัดการผู้ใช้งานและสิทธิ์ (Role Management)</h3>
        <p class="text-muted mb-0">กำหนดสิทธิ์การเข้าถึงระบบสำหรับ SuperAdmin, Admin, staff และ customer</p>
      </div>
      <div style="min-width: 280px;">
        <input v-model="search" type="text" class="form-control" placeholder="ค้นหาชื่อ, Username หรืออีเมล...">
      </div>
    </div>

    <div class="card shadow-sm border-0">
      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-light">
            <tr>
              <th class="ps-4">ID</th>
              <th>ชื่อ-นามสกุล</th>
              <th>Username</th>
              <th>อีเมล</th>
              <th>สิทธิ์ปัจจุบัน</th>
              <th>เปลี่ยนระดับสิทธิ์</th>
              <th class="text-end pe-4">จัดการ</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="loading">
              <td colspan="7" class="text-center py-4 text-muted">กำลังโหลดข้อมูล...</td>
            </tr>
            <tr v-for="u in filteredUsers" :key="u.id">
              <td class="ps-4 fw-bold">#{{ u.id }}</td>
              <td>{{ u.full_name }}</td>
              <td><code>{{ u.username }}</code></td>
              <td>{{ u.email }}</td>
              <td>
                <span class="badge" :class="roleBadgeClass(u.role)">{{ u.role }}</span>
              </td>
              <td style="width: 190px;">
                <select
                  class="form-select form-select-sm"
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
                  class="btn btn-sm btn-outline-danger"
                  :disabled="u.id === auth.user?.id"
                  @click="deleteUser(u)"
                >
                  <i class="bi bi-trash"></i> ลบ
                </button>
              </td>
            </tr>
            <tr v-if="!loading && filteredUsers.length === 0">
              <td colspan="7" class="text-center py-4 text-muted">ไม่พบข้อมูลผู้ใช้งาน</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>