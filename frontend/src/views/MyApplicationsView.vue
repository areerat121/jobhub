<script setup>
import { ref, onMounted, computed } from 'vue';
import axios from 'axios';
import { useAuthStore } from '../stores/auth';

const applications = ref([]);
const loading = ref(true);
const filterStatus = ref('all');
const searchQuery = ref('');

const auth = useAuthStore();

const fetchApplications = async () => {
  loading.value = true;
  try {
    const res = await axios.get('http://localhost:5090/api/applications/my', {
      headers: { Authorization: 'Bearer ' + auth.token }
    });
    applications.value = Array.isArray(res.data) ? res.data : [];
  } catch (err) {
    console.error('Error fetching applications:', err);
  } finally {
    loading.value = false;
  }
};

const normalizeStatus = (status) => {
  if (status === 'accepted' || status === 'rejected' || status === 'interview') return status;
  return 'pending';
};

const statusInfo = (status) => {
  const norm = normalizeStatus(status);
  switch (norm) {
    case 'interview':
      return {
        label: 'นัดสัมภาษณ์',
        style: 'background-color: #dbeafe; color: #1d4ed8; border: 1px solid #93c5fd;'
      };
    case 'accepted':
      return {
        label: 'ผ่านการคัดเลือก',
        style: 'background-color: #dcfce7; color: #15803d; border: 1px solid #86efac;'
      };
    case 'rejected':
      return {
        label: 'ไม่ผ่านการคัดเลือก',
        style: 'background-color: #fee2e2; color: #b91c1c; border: 1px solid #fca5a5;'
      };
    default:
      return {
        label: 'รอตรวจสอบ',
        style: 'background-color: #fef3c7; color: #b45309; border: 1px solid #fcd34d;'
      };
  }
};

const typeBadgeStyle = (type) => {
  const t = (type || '').toLowerCase();
  if (t.includes('intern')) return 'background-color: #e0f2fe; color: #0369a1; border: 1px solid #bae6fd;';
  if (t.includes('part')) return 'background-color: #fef3c7; color: #b45309; border: 1px solid #fde68a;';
  return 'background-color: #eff6ff; color: #1d4ed8; border: 1px solid #bfdbfe;';
};

const pendingCount = computed(() => applications.value.filter(a => normalizeStatus(a.status) === 'pending').length);
const interviewCount = computed(() => applications.value.filter(a => normalizeStatus(a.status) === 'interview').length);
const acceptedCount = computed(() => applications.value.filter(a => normalizeStatus(a.status) === 'accepted').length);
const rejectedCount = computed(() => applications.value.filter(a => normalizeStatus(a.status) === 'rejected').length);

const filteredApplications = computed(() => {
  return applications.value.filter(app => {
    const norm = normalizeStatus(app.status);
    const matchStatus = filterStatus.value === 'all' || norm === filterStatus.value;
    const q = searchQuery.value.toLowerCase().trim();
    const matchText = !q ||
      (app.job_title || '').toLowerCase().includes(q) ||
      (app.company_name || '').toLowerCase().includes(q) ||
      (app.location || '').toLowerCase().includes(q);
    return matchStatus && matchText;
  });
});

const formatDate = (dateStr) => {
  if (!dateStr) return '-';
  try {
    return new Date(dateStr).toLocaleDateString('th-TH', {
      year: 'numeric',
      month: 'numeric',
      day: 'numeric'
    });
  } catch {
    return dateStr;
  }
};

onMounted(() => {
  fetchApplications();
});
</script>

<template>
  <div class="min-vh-100 py-4 py-md-5" style="background: linear-gradient(180deg, #eff6ff 0%, #f8fafc 40%, #f1f5f9 100%);">
    <div class="container" style="max-width: 1140px;">
      <!-- Back Button & Header -->
      <div class="mb-4">
        <router-link
          to="/"
          class="btn btn-sm bg-white border rounded-3 px-3 py-2 text-secondary fw-medium shadow-sm mb-3 d-inline-flex align-items-center gap-2"
          style="border-color: #dbeafe !important;"
        >
          <i class="bi bi-arrow-left"></i>
          กลับหน้ารวมประกาศงาน
        </router-link>

        <div class="d-flex flex-column flex-md-row md-align-items-center justify-content-between gap-2">
          <div>
            <h2 class="fw-bold mb-1 d-flex align-items-center gap-2" style="color: #1e3a8a;">
              <span class="d-inline-flex align-items-center justify-content-center rounded-3" style="width: 40px; height: 40px; background-color: #dbeafe; color: #1d4ed8;">
                <i class="bi bi-clock-history fs-5"></i>
              </span>
              ประวัติการสมัครงานและติดตามสถานะ
            </h2>
            <p class="text-secondary mb-0 ms-1">ตรวจสอบสถานะการพิจารณาใบสมัครงานและที่ฝึกงานของคุณได้แบบเรียลไทม์</p>
          </div>
        </div>
      </div>

      <!-- Summary Cards -->
      <div class="row row-cols-2 row-cols-md-3 row-cols-lg-5 g-3 mb-4">
        <div class="col">
          <div
            @click="filterStatus = 'all'"
            class="card border-0 rounded-4 shadow-sm h-100 p-3"
            role="button"
            :style="filterStatus === 'all'
              ? 'background: #ffffff; border-left: 5px solid #1e3a8a !important; box-shadow: 0 0 0 2px #bfdbfe !important; cursor: pointer; transition: all 0.2s;'
              : 'background: #ffffff; border-left: 5px solid #1e3a8a !important; cursor: pointer; transition: all 0.2s;'"
          >
            <div class="d-flex align-items-center justify-content-between gap-2">
              <div>
                <div class="small fw-semibold text-secondary mb-1">ใบสมัครทั้งหมด</div>
                <div class="d-flex align-items-baseline gap-1">
                  <span class="fs-3 fw-bold lh-1" style="color: #1e3a8a;">{{ applications.length }}</span>
                  <span class="small text-muted">รายการ</span>
                </div>
              </div>
              <span class="rounded-4 d-inline-flex align-items-center justify-content-center flex-shrink-0" style="width: 42px; height: 42px; background-color: #eff6ff; color: #1d4ed8;">
                <i class="bi bi-file-earmark-text-fill fs-5"></i>
              </span>
            </div>
          </div>
        </div>

        <div class="col">
          <div
            @click="filterStatus = 'pending'"
            class="card border-0 rounded-4 shadow-sm h-100 p-3"
            role="button"
            :style="filterStatus === 'pending'
              ? 'background: #ffffff; border-left: 5px solid #d97706 !important; box-shadow: 0 0 0 2px #fde68a !important; cursor: pointer; transition: all 0.2s;'
              : 'background: #ffffff; border-left: 5px solid #d97706 !important; cursor: pointer; transition: all 0.2s;'"
          >
            <div class="d-flex align-items-center justify-content-between gap-2">
              <div>
                <div class="small fw-semibold text-secondary mb-1">รอตรวจสอบ</div>
                <div class="d-flex align-items-baseline gap-1">
                  <span class="fs-3 fw-bold lh-1" style="color: #b45309;">{{ pendingCount }}</span>
                  <span class="small text-muted">รายการ</span>
                </div>
              </div>
              <span class="rounded-4 d-inline-flex align-items-center justify-content-center flex-shrink-0" style="width: 42px; height: 42px; background-color: #fef3c7; color: #d97706;">
                <i class="bi bi-hourglass-split fs-5"></i>
              </span>
            </div>
          </div>
        </div>

        <div class="col">
          <div
            @click="filterStatus = 'interview'"
            class="card border-0 rounded-4 shadow-sm h-100 p-3"
            role="button"
            :style="filterStatus === 'interview'
              ? 'background: #ffffff; border-left: 5px solid #1d4ed8 !important; box-shadow: 0 0 0 2px #93c5fd !important; cursor: pointer; transition: all 0.2s;'
              : 'background: #ffffff; border-left: 5px solid #1d4ed8 !important; cursor: pointer; transition: all 0.2s;'"
          >
            <div class="d-flex align-items-center justify-content-between gap-2">
              <div>
                <div class="small fw-semibold text-secondary mb-1">นัดสัมภาษณ์</div>
                <div class="d-flex align-items-baseline gap-1">
                  <span class="fs-3 fw-bold lh-1" style="color: #1d4ed8;">{{ interviewCount }}</span>
                  <span class="small text-muted">รายการ</span>
                </div>
              </div>
              <span class="rounded-4 d-inline-flex align-items-center justify-content-center flex-shrink-0" style="width: 42px; height: 42px; background-color: #dbeafe; color: #1d4ed8;">
                <i class="bi bi-calendar-event-fill fs-5"></i>
              </span>
            </div>
          </div>
        </div>

        <div class="col">
          <div
            @click="filterStatus = 'accepted'"
            class="card border-0 rounded-4 shadow-sm h-100 p-3"
            role="button"
            :style="filterStatus === 'accepted'
              ? 'background: #ffffff; border-left: 5px solid #16a34a !important; box-shadow: 0 0 0 2px #86efac !important; cursor: pointer; transition: all 0.2s;'
              : 'background: #ffffff; border-left: 5px solid #16a34a !important; cursor: pointer; transition: all 0.2s;'"
          >
            <div class="d-flex align-items-center justify-content-between gap-2">
              <div>
                <div class="small fw-semibold text-secondary mb-1">ผ่านการคัดเลือก</div>
                <div class="d-flex align-items-baseline gap-1">
                  <span class="fs-3 fw-bold lh-1" style="color: #15803d;">{{ acceptedCount }}</span>
                  <span class="small text-muted">รายการ</span>
                </div>
              </div>
              <span class="rounded-4 d-inline-flex align-items-center justify-content-center flex-shrink-0" style="width: 42px; height: 42px; background-color: #dcfce7; color: #16a34a;">
                <i class="bi bi-check-circle-fill fs-5"></i>
              </span>
            </div>
          </div>
        </div>

        <div class="col">
          <div
            @click="filterStatus = 'rejected'"
            class="card border-0 rounded-4 shadow-sm h-100 p-3"
            role="button"
            :style="filterStatus === 'rejected'
              ? 'background: #ffffff; border-left: 5px solid #dc2626 !important; box-shadow: 0 0 0 2px #fca5a5 !important; cursor: pointer; transition: all 0.2s;'
              : 'background: #ffffff; border-left: 5px solid #dc2626 !important; cursor: pointer; transition: all 0.2s;'"
          >
            <div class="d-flex align-items-center justify-content-between gap-2">
              <div>
                <div class="small fw-semibold text-secondary mb-1">ไม่ผ่านคัดเลือก</div>
                <div class="d-flex align-items-baseline gap-1">
                  <span class="fs-3 fw-bold lh-1" style="color: #b91c1c;">{{ rejectedCount }}</span>
                  <span class="small text-muted">รายการ</span>
                </div>
              </div>
              <span class="rounded-4 d-inline-flex align-items-center justify-content-center flex-shrink-0" style="width: 42px; height: 42px; background-color: #fee2e2; color: #dc2626;">
                <i class="bi bi-x-circle-fill fs-5"></i>
              </span>
            </div>
          </div>
        </div>
      </div>
      <!-- Search & Filter Bar -->
      <div class="card border-0 rounded-4 shadow-sm p-3 mb-4" style="background: #ffffff;">
        <div class="row g-2 align-items-center">
          <div class="col-lg-4">
            <div class="input-group">
              <span class="input-group-text bg-white border-end-0 rounded-start-3" style="border-color: #dbeafe;">
                <i class="bi bi-search text-primary"></i>
              </span>
              <input
                v-model="searchQuery"
                type="text"
                class="form-control border-start-0 rounded-end-3 shadow-none"
                placeholder="ค้นหาตำแหน่งงาน, บริษัท หรือสถานที่..."
                style="border-color: #dbeafe;"
              />
            </div>
          </div>
          <div class="col-lg-8 d-flex flex-wrap flex-lg-nowrap justify-content-lg-end gap-1">
            <button
              @click="filterStatus = 'all'"
              class="btn btn-sm rounded-3 px-3 fw-medium"
              :style="filterStatus === 'all' ? 'background-color: #1d4ed8; color: #fff;' : 'background-color: #eff6ff; color: #1e3a8a;'"
            >
              ทั้งหมด ({{ applications.length }})
            </button>
            <button
              @click="filterStatus = 'pending'"
              class="btn btn-sm rounded-3 px-3 fw-medium"
              :style="filterStatus === 'pending' ? 'background-color: #d97706; color: #fff;' : 'background-color: #fffbeb; color: #b45309;'"
            >
              รอตรวจสอบ ({{ pendingCount }})
            </button>
            <button
              @click="filterStatus = 'interview'"
              class="btn btn-sm rounded-3 px-3 fw-medium"
              :style="filterStatus === 'interview' ? 'background-color: #1d4ed8; color: #fff;' : 'background-color: #dbeafe; color: #1d4ed8;'"
            >
              นัดสัมภาษณ์ ({{ interviewCount }})
            </button>
            <button
              @click="filterStatus = 'accepted'"
              class="btn btn-sm rounded-3 px-3 fw-medium"
              :style="filterStatus === 'accepted' ? 'background-color: #16a34a; color: #fff;' : 'background-color: #f0fdf4; color: #15803d;'"
            >
              ผ่านคัดเลือก ({{ acceptedCount }})
            </button>
            <button
              @click="filterStatus = 'rejected'"
              class="btn btn-sm rounded-3 px-3 fw-medium"
              :style="filterStatus === 'rejected' ? 'background-color: #dc2626; color: #fff;' : 'background-color: #fef2f2; color: #b91c1c;'"
            >
              ไม่ผ่านคัดเลือก ({{ rejectedCount }})
            </button>
          </div>
        </div>
      </div>

      <!-- Applications Table Card -->
      <div class="card border-0 rounded-4 shadow-sm overflow-hidden" style="background: #ffffff;">
        <div v-if="loading" class="text-center py-5">
          <div class="spinner-border text-primary" role="status"></div>
          <p class="text-secondary mt-2 mb-0">กำลังโหลดข้อมูลใบสมัคร...</p>
        </div>

        <div v-else-if="filteredApplications.length === 0" class="text-center py-5 px-3">
          <div class="d-inline-flex align-items-center justify-content-center rounded-circle mb-3" style="width: 64px; height: 64px; background-color: #eff6ff; color: #1d4ed8;">
            <i class="bi bi-inbox fs-2"></i>
          </div>
          <h5 class="fw-bold mb-1" style="color: #1e3a8a;">ไม่พบรายการใบสมัครงาน</h5>
          <p class="text-secondary small mb-3">
            {{ applications.length === 0 ? 'คุณยังไม่ได้สมัครงานในระบบ เริ่มค้นหางานที่ใช่ได้เลย' : 'ลองเปลี่ยนคำค้นหาหรือตัวกรองสถานะดูอีกครั้ง' }}
          </p>
          <router-link v-if="applications.length === 0" to="/" class="btn btn-primary rounded-3 px-4">
            <i class="bi bi-search me-1"></i> ค้นหาตำแหน่งงาน
          </router-link>
        </div>

        <div v-else class="table-responsive">
          <table class="table table-hover align-middle mb-0">
            <thead style="background-color: #f8fafc; border-bottom: 1px solid #e2e8f0;">
              <tr class="text-secondary small">
                <th class="ps-4 py-3 fw-semibold">ตำแหน่งงาน / บริษัท</th>
                <th class="py-3 fw-semibold">ประเภท</th>
                <th class="py-3 fw-semibold">สถานที่</th>
                <th class="py-3 fw-semibold text-center">ไฟล์ Resume</th>
                <th class="py-3 fw-semibold text-center">วันที่สมัคร</th>
                <th class="pe-4 py-3 fw-semibold text-end">สถานะใบสมัคร</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="app in filteredApplications" :key="app.id" style="border-bottom: 1px solid #f1f5f9;">
                <td class="ps-4 py-3">
                  <router-link
                    :to="`/jobs/${app.job_id}`"
                    class="fw-bold text-decoration-none d-block mb-1"
                    style="color: #1d4ed8;"
                  >
                    {{ app.job_title }}
                  </router-link>
                  <div class="small text-secondary">{{ app.company_name }}</div>
                </td>
                <td class="py-3">
                  <span class="badge rounded-pill px-3 py-1 fw-medium text-nowrap" :style="typeBadgeStyle(app.job_type)">
                    {{ app.job_type }}
                  </span>
                </td>
                <td class="py-3 text-secondary small" style="max-width: 240px;">
                  {{ app.location || '-' }}
                </td>
                <td class="py-3 text-center">
                  <a
                    v-if="app.resume_url"
                    :href="app.resume_url"
                    target="_blank"
                    rel="noopener"
                    class="btn btn-sm rounded-3 px-3 py-1 text-nowrap fw-medium d-inline-flex align-items-center gap-1"
                    style="background-color: #eff6ff; color: #1d4ed8; border: 1px solid #bfdbfe;"
                  >
                    <i class="bi bi-file-earmark-pdf"></i>
                    เปิดดู Resume
                  </a>
                  <span v-else class="text-muted small">-</span>
                </td>
                <td class="py-3 text-center text-secondary small text-nowrap">
                  {{ formatDate(app.applied_at || app.created_at) }}
                </td>
                <td class="pe-4 py-3 text-end">
                  <span
                    class="badge rounded-3 px-3 py-2 fw-semibold text-nowrap"
                    :style="statusInfo(app.status).style"
                  >
                    {{ statusInfo(app.status).label }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>