<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import { useAuthStore } from '../stores/auth';

const auth = useAuthStore();
const applications = ref([]);
const loading = ref(true);

const fetchMyApps = async () => {
  loading.value = true;
  try {
    const res = await axios.get('http://localhost:5090/api/applications/my', {
      headers: { Authorization: `Bearer ${auth.token}` }
    });
    applications.value = res.data;
  } catch (err) {
    alert('ไม่สามารถโหลดประวัติการสมัครงานได้');
  } finally {
    loading.value = false;
  }
};

const statusInfo = (status) => {
  switch (status) {
    case 'interview': return { label: 'นัดสัมภาษณ์', class: 'bg-warning text-dark' };
    case 'accepted': return { label: 'ผ่านการคัดเลือก', class: 'bg-success' };
    case 'rejected': return { label: 'ไม่ผ่านการคัดเลือก', class: 'bg-danger' };
    default: return { label: 'รอตรวจสอบ', class: 'bg-secondary' };
  }
};

onMounted(fetchMyApps);
</script>

<template>
  <div class="container py-5">
    <router-link to="/" class="btn btn-outline-secondary btn-sm mb-4">
      <i class="bi bi-arrow-left me-1"></i>กลับหน้ารวมประกาศงาน
    </router-link>
    <div class="mb-4">
      <h3 class="fw-bold mb-1"><i class="bi bi-clock-history text-primary me-2"></i>ประวัติการสมัครงานและติดตามสถานะ</h3>
      <p class="text-muted mb-0">ตรวจสอบสถานะการพิจารณาใบสมัครงานและที่ฝึกงานของคุณ</p>
    </div>

    <div class="card shadow-sm border-0">
      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-light">
            <tr>
              <th class="ps-4">ตำแหน่งงาน / บริษัท</th>
              <th>ประเภท</th>
              <th>สถานที่</th>
              <th>ไฟล์ Resume</th>
              <th>วันที่สมัคร</th>
              <th class="text-end pe-4">สถานะใบสมัคร</th>
            </tr>
          </thead>
          <tbody>
            <tr v-if="loading">
              <td colspan="6" class="text-center py-4 text-muted">กำลังโหลดข้อมูล...</td>
            </tr>
            <tr v-for="app in applications" :key="app.id">
              <td class="ps-4">
                <router-link :to="`/jobs/${app.job_id}`" class="fw-bold text-decoration-none">
                  {{ app.job_title }}
                </router-link>
                <div class="small text-muted">{{ app.company_name }}</div>
              </td>
              <td>
                <span class="badge bg-info text-dark">{{ app.job_type }}</span>
              </td>
              <td>{{ app.location }}</td>
              <td>
                <a
                  :href="`http://localhost:5090${app.resume_url}`"
                  target="_blank"
                  class="btn btn-sm btn-outline-primary"
                >
                  <i class="bi bi-file-earmark-pdf me-1"></i><span class="text-nowrap"><span class="text-nowrap">เปิดดู Resume</span></span>
                </a>
              </td>
              <td class="small text-muted">{{ new Date(app.applied_at).toLocaleDateString('th-TH') }}</td>
              <td class="text-end pe-4">
                <span class="badge fs-6" :class="statusInfo(app.status).class">
                  {{ statusInfo(app.status).label }}
                </span>
              </td>
            </tr>
            <tr v-if="!loading && applications.length === 0">
              <td colspan="6" class="text-center py-5 text-muted">
                คุณยังไม่มีประวัติการสมัครงาน <router-link to="/">ค้นหาตำแหน่งงานเลย</router-link>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>