<template>
  <div class="d-flex min-vh-100" style="background-color: #f8fafc;">
    <!-- Left Sidebar -->
    <aside class="bg-white border-end d-none d-lg-flex flex-column justify-content-between p-3" style="width: 260px; flex-shrink: 0;">
      <div>
        <div class="px-3 py-2 mb-3">
          <div class="text-uppercase text-muted fw-bold" style="font-size: 0.7rem; letter-spacing: 0.08em;">Admin Workspace</div>
          <div class="fw-bold text-dark fs-5 mt-1">แผงควบคุมระบบ</div>
        </div>

        <nav class="nav flex-column gap-1">
          <button
            @click="activeTab = 'jobs'"
            class="btn text-start d-flex align-items-center justify-content-between px-3 py-2 rounded-3 border-0"
            :class="activeTab === 'jobs' ? 'bg-primary text-white fw-semibold shadow-sm' : 'text-secondary bg-transparent'"
          >
            <span><i class="bi bi-briefcase me-2"></i>ประกาศรับสมัครงาน</span>
            <span class="badge rounded-pill" :class="activeTab === 'jobs' ? 'bg-white text-primary' : 'bg-light text-dark'">{{ jobs.length }}</span>
          </button>

          <button
            @click="activeTab = 'applications'"
            class="btn text-start d-flex align-items-center justify-content-between px-3 py-2 rounded-3 border-0"
            :class="activeTab === 'applications' ? 'bg-primary text-white fw-semibold shadow-sm' : 'text-secondary bg-transparent'"
          >
            <span><i class="bi bi-file-earmark-person me-2"></i>ใบสมัครงานทั้งหมด</span>
            <span class="badge rounded-pill" :class="activeTab === 'applications' ? 'bg-white text-primary' : 'bg-light text-dark'">{{ applications.length }}</span>
          </button>

          <router-link
            to="/users"
            class="btn text-start d-flex align-items-center justify-content-between px-3 py-2 rounded-3 text-secondary text-decoration-none"
          >
            <span><i class="bi bi-people me-2"></i>จัดการผู้ใช้งาน & สิทธิ์</span>
            <i class="bi bi-chevron-right small opacity-50"></i>
          </router-link>

          <hr class="my-2 text-muted opacity-25">

          <router-link
            to="/"
            class="btn text-start d-flex align-items-center px-3 py-2 rounded-3 text-secondary text-decoration-none"
          >
            <i class="bi bi-globe me-2"></i>เปิดหน้าเว็บฝั่งผู้สมัคร
          </router-link>
        </nav>
      </div>

      <div class="p-3 rounded-4 bg-light border">
        <div class="d-flex align-items-center gap-2 mb-1">
          <span class="badge bg-success rounded-circle p-1"></span>
          <span class="fw-semibold small text-dark">สถานะระบบปกติ</span>
        </div>
        <div class="text-muted" style="font-size: 0.75rem;">ฐานข้อมูลเชื่อมต่อเรียลไทม์ ({{ jobs.length }} ตำแหน่ง)</div>
      </div>
    </aside>

    <!-- Main Content Area -->
    <main class="flex-grow-1 p-3 p-md-4" style="overflow-x: hidden;">
      <div class="container-fluid" style="max-width: 1280px;">
        <!-- Page Header -->
        <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
          <div>
            <h4 class="fw-bold text-dark mb-1">
              {{ activeTab === 'jobs' ? 'จัดการประกาศรับสมัครงาน' : 'คัดกรองและตรวจสอบใบสมัครงาน' }}
            </h4>
            <p class="text-muted small mb-0">
              {{ activeTab === 'jobs' ? 'เพิ่ม แก้ไข เปิด-ปิดรับสมัคร และตรวจสอบรายละเอียดตำแหน่งงานทั้งหมด' : 'ตรวจสอบเอกสาร Resume และอัปเดตสถานะการคัดเลือกผู้สมัคร' }}
            </p>
          </div>

          <div class="d-flex gap-2">
            <div class="btn-group d-lg-none">
              <button @click="activeTab = 'jobs'" class="btn btn-sm" :class="activeTab === 'jobs' ? 'btn-primary' : 'btn-outline-primary'">งาน ({{ jobs.length }})</button>
              <button @click="activeTab = 'applications'" class="btn btn-sm" :class="activeTab === 'applications' ? 'btn-primary' : 'btn-outline-primary'">ใบสมัคร ({{ applications.length }})</button>
            </div>

            <button @click="openCreateModal" class="btn btn-primary fw-semibold rounded-3 px-4 py-2 shadow-sm">
              <i class="bi bi-plus-lg me-1"></i> ลงประกาศงานใหม่
            </button>
          </div>
        </div>

        <!-- 4 Clean Minimal KPI Cards -->
        <div class="row g-3 mb-4">
          <div class="col-6 col-xl-3">
            <div class="bg-white p-3 p-md-4 rounded-4 border shadow-sm h-100">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <span class="text-muted small fw-medium">งานที่เปิดรับสมัคร</span>
                <span class="rounded-3 bg-primary bg-opacity-10 text-primary d-flex align-items-center justify-content-center" style="width: 36px; height: 36px;">
                  <i class="bi bi-briefcase-fill"></i>
                </span>
              </div>
              <div class="fs-2 fw-bold text-dark">{{ jobs.filter(j => j.status === 'open').length }} <span class="fs-6 fw-normal text-muted">/ {{ jobs.length }}</span></div>
            </div>
          </div>

          <div class="col-6 col-xl-3">
            <div class="bg-white p-3 p-md-4 rounded-4 border shadow-sm h-100">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <span class="text-muted small fw-medium">ใบสมัครทั้งหมด</span>
                <span class="rounded-3 bg-success bg-opacity-10 text-success d-flex align-items-center justify-content-center" style="width: 36px; height: 36px;">
                  <i class="bi bi-file-earmark-check-fill"></i>
                </span>
              </div>
              <div class="fs-2 fw-bold text-dark">{{ applications.length }} <span class="fs-6 fw-normal text-muted">รายการ</span></div>
            </div>
          </div>

          <div class="col-6 col-xl-3">
            <div class="bg-white p-3 p-md-4 rounded-4 border shadow-sm h-100">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <span class="text-muted small fw-medium">ใบสมัครรอตรวจสอบ</span>
                <span class="rounded-3 bg-warning bg-opacity-10 text-warning d-flex align-items-center justify-content-center" style="width: 36px; height: 36px;">
                  <i class="bi bi-clock-history"></i>
                </span>
              </div>
              <div class="fs-2 fw-bold text-dark">{{ applications.filter(a => a.status !== 'accepted' && a.status !== 'rejected').length }} <span class="fs-6 fw-normal text-muted">รายการ</span></div>
            </div>
          </div>

          <div class="col-6 col-xl-3">
            <div class="bg-white p-3 p-md-4 rounded-4 border shadow-sm h-100">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <span class="text-muted small fw-medium">องค์กร / บริษัท</span>
                <span class="rounded-3 bg-info bg-opacity-10 text-info d-flex align-items-center justify-content-center" style="width: 36px; height: 36px;">
                  <i class="bi bi-building"></i>
                </span>
              </div>
              <div class="fs-2 fw-bold text-dark">{{ new Set(jobs.map(j => j.company_name)).size }} <span class="fs-6 fw-normal text-muted">แห่ง</span></div>
            </div>
          </div>
        </div>

        <!-- Jobs Search & Category Filter Toolbar -->
        <div v-if="activeTab === 'jobs'" class="bg-white p-3 rounded-4 border shadow-sm mb-3">
          <div class="row g-2 align-items-center">
            <div class="col-md-5">
              <div class="input-group">
                <span class="input-group-text bg-light border-end-0 text-muted"><i class="bi bi-search"></i></span>
                <input v-model="searchQuery" type="text" class="form-control bg-light border-start-0" placeholder="ค้นหาตำแหน่งงาน, ชื่อบริษัท หรือจังหวัด...">
              </div>
            </div>
            <div class="col-md-7 d-flex flex-wrap justify-content-md-end gap-1">
              <button @click="filterType = 'all'" class="btn btn-sm rounded-pill px-3" :class="filterType === 'all' ? 'btn-dark' : 'btn-light text-secondary'">
                ทั้งหมด ({{ jobs.length }})
              </button>
              <button @click="filterType = 'full-time'" class="btn btn-sm rounded-pill px-3" :class="filterType === 'full-time' ? 'btn-primary' : 'btn-light text-secondary'">
                งานประจำ ({{ jobs.filter(j => j.job_type === 'full-time').length }})
              </button>
              <button @click="filterType = 'internship'" class="btn btn-sm rounded-pill px-3" :class="filterType === 'internship' ? 'btn-success' : 'btn-light text-secondary'">
                นักศึกษาฝึกงาน ({{ jobs.filter(j => j.job_type === 'internship').length }})
              </button>
              <button @click="filterType = 'part-time'" class="btn btn-sm rounded-pill px-3" :class="filterType === 'part-time' ? 'btn-warning text-dark fw-semibold' : 'btn-light text-secondary'">
                พาร์ทไทม์ ({{ jobs.filter(j => j.job_type === 'part-time').length }})
              </button>
            </div>
          </div>
        </div>

        <!-- Jobs Table -->
        <div v-if="activeTab === 'jobs'" class="bg-white rounded-4 border shadow-sm overflow-hidden">
          <div class="table-responsive">
            <table class="table table-hover align-middle mb-0">
              <thead class="bg-light text-muted small">
                <tr>
                  <th class="ps-4 py-3">ID</th>
                  <th class="py-3">ตำแหน่งงาน / บริษัท</th>
                  <th class="py-3">ประเภท</th>
                  <th class="py-3">สถานที่</th>
                  <th class="py-3">สถานะ</th>
                  <th class="pe-4 py-3 text-end">จัดการ</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="job in filteredJobs" :key="job.id">
                  <td class="ps-4 fw-semibold text-muted">#{{ job.id }}</td>
                  <td>
                    <div class="fw-bold text-dark">{{ job.title }}</div>
                    <div class="text-muted small">{{ job.company_name }}</div>
                  </td>
                  <td>
                    <span class="badge rounded-pill px-3 py-1"
                      :class="job.job_type === 'full-time' ? 'bg-primary bg-opacity-10 text-primary' : job.job_type === 'internship' ? 'bg-success bg-opacity-10 text-success' : 'bg-warning bg-opacity-25 text-dark'">
                      {{ job.job_type }}
                    </span>
                  </td>
                  <td class="text-secondary small">{{ job.location }}</td>
                  <td>
                    <button @click="toggleStatus(job)" class="btn btn-sm rounded-pill px-3 fw-semibold"
                      :class="job.status === 'open' ? 'btn-success' : 'btn-secondary'">
                      {{ job.status === 'open' ? 'เปิดรับสมัคร' : 'ปิดรับสมัคร' }}
                    </button>
                  </td>
                  <td class="pe-4 text-end">
                    <div class="btn-group btn-group-sm">
                      <router-link :to="'/jobs/' + job.id" class="btn btn-outline-secondary" title="ดูหน้างาน"><i class="bi bi-eye"></i></router-link>
                      <button @click="openEditModal(job)" class="btn btn-outline-warning text-dark" title="แก้ไข"><i class="bi bi-pencil"></i> แก้ไข</button>
                      <button @click="deleteJob(job.id)" class="btn btn-outline-danger" title="ลบ"><i class="bi bi-trash"></i> ลบ</button>
                    </div>
                  </td>
                </tr>
                <tr v-if="filteredJobs.length === 0">
                  <td colspan="6" class="text-center py-5 text-muted">ไม่พบตำแหน่งงานที่ตรงกับเงื่อนไขการค้นหา</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Applications Search & Status Filter Toolbar -->
        <div v-if="activeTab === 'applications'" class="bg-white p-3 rounded-4 border shadow-sm mb-3">
          <div class="row g-2 align-items-center">
            <div class="col-md-5">
              <div class="input-group">
                <span class="input-group-text bg-light border-end-0 text-muted"><i class="bi bi-search"></i></span>
                <input v-model="appSearchQuery" type="text" class="form-control bg-light border-start-0" placeholder="ค้นหาชื่อผู้สมัคร, อีเมล หรือตำแหน่งงาน...">
              </div>
            </div>
            <div class="col-md-7 d-flex flex-wrap justify-content-md-end gap-1">
              <button @click="appFilterStatus = 'all'" class="btn btn-sm rounded-pill px-3" :class="appFilterStatus === 'all' ? 'btn-dark' : 'btn-light text-secondary'">
                ทั้งหมด ({{ applications.length }})
              </button>
              <button @click="appFilterStatus = 'pending'" class="btn btn-sm rounded-pill px-3" :class="appFilterStatus === 'pending' ? 'btn-warning text-dark fw-semibold' : 'btn-light text-secondary'">
                รอตรวจสอบ ({{ applications.filter(a => a.status !== 'accepted' && a.status !== 'rejected').length }})
              </button>
              <button @click="appFilterStatus = 'accepted'" class="btn btn-sm rounded-pill px-3" :class="appFilterStatus === 'accepted' ? 'btn-success' : 'btn-light text-secondary'">
                ผ่านการคัดเลือก ({{ applications.filter(a => a.status === 'accepted').length }})
              </button>
              <button @click="appFilterStatus = 'rejected'" class="btn btn-sm rounded-pill px-3" :class="appFilterStatus === 'rejected' ? 'btn-danger' : 'btn-light text-secondary'">
                ไม่ผ่านการคัดเลือก ({{ applications.filter(a => a.status === 'rejected').length }})
              </button>
            </div>
          </div>
        </div>

        <!-- Applications Table -->
        <div v-if="activeTab === 'applications'" class="bg-white rounded-4 border shadow-sm overflow-hidden">
          <div class="table-responsive">
            <table class="table table-hover align-middle mb-0">
              <thead class="bg-light text-muted small">
                <tr>
                  <th class="ps-4 py-3">ผู้สมัคร</th>
                  <th class="py-3">ตำแหน่งที่สมัคร</th>
                  <th class="py-3">Resume / เอกสาร</th>
                  <th class="py-3">สถานะปัจจุบัน</th>
                  <th class="pe-4 py-3 text-end">เปลี่ยนสถานะ</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="app in filteredApplications" :key="app.id">
                  <td class="ps-4">
                    <div class="fw-bold text-dark">{{ app.applicant_name || app.full_name || 'ผู้สมัคร #' + app.user_id }}</div>
                    <div class="text-muted small">{{ app.applicant_email || app.email }}</div>
                  </td>
                  <td>
                    <div class="fw-semibold text-dark">{{ app.job_title }}</div>
                    <div class="text-muted small">{{ app.company_name }}</div>
                  </td>
                  <td>
                    <a v-if="app.resume_url" :href="app.resume_url" target="_blank" class="btn btn-sm btn-outline-primary rounded-pill px-3">
                      <i class="bi bi-file-earmark-pdf me-1"></i> เปิดดู Resume
                    </a>
                    <span v-else class="text-muted small">- ไม่มีไฟล์แนบ -</span>
                  </td>
                  <td>
                    <span class="badge rounded-pill px-3 py-1"
                      :class="app.status === 'accepted' ? 'bg-success' : app.status === 'rejected' ? 'bg-danger' : 'bg-warning text-dark'">
                      {{ app.status === 'accepted' ? 'ผ่านการคัดเลือก' : app.status === 'rejected' ? 'ไม่ผ่านการคัดเลือก' : 'รอตรวจสอบ' }}
                    </span>
                  </td>
                  <td class="pe-4 text-end">
                    <select
                      :value="app.status === 'accepted' || app.status === 'rejected' ? app.status : 'pending'"
                      @change="updateAppStatus(app.id, $event.target.value)"
                      class="form-select form-select-sm d-inline-block w-auto rounded-3 fw-semibold"
                    >
                      <option value="pending">รอตรวจสอบ</option>
                      <option value="accepted">ผ่านการคัดเลือก / นัดสัมภาษณ์</option>
                      <option value="rejected">ไม่ผ่านการคัดเลือก</option>
                    </select>
                  </td>
                </tr>
                <tr v-if="filteredApplications.length === 0">
                  <td colspan="5" class="text-center py-5 text-muted">ไม่พบรายการใบสมัครงานที่ตรงกับเงื่อนไข</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>

    <!-- Create / Edit Job Modal -->
    <div v-if="showModal" class="modal d-block" tabindex="-1" style="background: rgba(15, 23, 42, 0.55);">
      <div class="modal-dialog modal-lg modal-dialog-centered">
        <div class="modal-content border-0 rounded-4 shadow">
          <div class="modal-header border-bottom px-4 py-3">
            <h5 class="modal-title fw-bold">{{ isEditing ? 'แก้ไขประกาศรับสมัครงาน' : 'ลงประกาศรับสมัครงานใหม่' }}</h5>
            <button type="button" class="btn-close" @click="showModal = false"></button>
          </div>
          <form @submit.prevent="saveJob">
            <div class="modal-body p-4">
              <div class="row g-3">
                <div class="col-md-6">
                  <label class="form-label fw-semibold small">ชื่อตำแหน่งงาน</label>
                  <input v-model="jobForm.title" type="text" class="form-control" required>
                </div>
                <div class="col-md-6">
                  <label class="form-label fw-semibold small">ชื่อบริษัท / องค์กร</label>
                  <input v-model="jobForm.company_name" type="text" class="form-control" required>
                </div>
                <div class="col-md-6">
                  <label class="form-label fw-semibold small">ประเภทงาน</label>
                  <select v-model="jobForm.job_type" class="form-select" required>
                    <option value="full-time">งานประจำ (Full-time)</option>
                    <option value="internship">นักศึกษาฝึกงาน (Internship)</option>
                    <option value="part-time">พาร์ทไทม์ (Part-time)</option>
                  </select>
                </div>
                <div class="col-md-6">
                  <label class="form-label fw-semibold small">สถานที่ปฏิบัติงาน</label>
                  <input v-model="jobForm.location" type="text" class="form-control" required>
                </div>
                <div class="col-12">
                  <label class="form-label fw-semibold small">รายละเอียดงาน</label>
                  <textarea v-model="jobForm.description" class="form-control" rows="3" required></textarea>
                </div>
                <div class="col-12">
                  <label class="form-label fw-semibold small">คุณสมบัติผู้สมัคร</label>
                  <textarea v-model="jobForm.requirements" class="form-control" rows="3"></textarea>
                </div>
              </div>
            </div>
            <div class="modal-footer border-top px-4 py-3">
              <button type="button" class="btn btn-light" @click="showModal = false">ยกเลิก</button>
              <button type="submit" class="btn btn-primary px-4 fw-semibold">บันทึกข้อมูล</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:5090/api' });
api.interceptors.request.use(cfg => {
  const token = localStorage.getItem('token') || JSON.parse(localStorage.getItem('auth') || '{}')?.token;
  if (token) cfg.headers.Authorization = 'Bearer ' + token;
  return cfg;
});

const activeTab = ref('jobs');
const jobs = ref([]);
const applications = ref([]);

const searchQuery = ref('');
const filterType = ref('all');

const appSearchQuery = ref('');
const appFilterStatus = ref('all');

const showModal = ref(false);
const isEditing = ref(false);
const editingId = ref(null);
const jobForm = ref({
  title: '',
  company_name: '',
  job_type: 'full-time',
  location: '',
  description: '',
  requirements: ''
});

const filteredJobs = computed(() => {
  return jobs.value.filter(j => {
    const matchType = filterType.value === 'all' || j.job_type === filterType.value;
    const q = searchQuery.value.toLowerCase().trim();
    const matchText = !q ||
      (j.title || '').toLowerCase().includes(q) ||
      (j.company_name || '').toLowerCase().includes(q) ||
      (j.location || '').toLowerCase().includes(q);
    return matchType && matchText;
  });
});

const filteredApplications = computed(() => {
  return applications.value.filter(a => {
    const isAccepted = a.status === 'accepted';
    const isRejected = a.status === 'rejected';
    const isPending = !isAccepted && !isRejected;
    const matchStatus =
      appFilterStatus.value === 'all' ||
      (appFilterStatus.value === 'pending' && isPending) ||
      (appFilterStatus.value === 'accepted' && isAccepted) ||
      (appFilterStatus.value === 'rejected' && isRejected);
    const q = appSearchQuery.value.toLowerCase().trim();
    const matchText = !q ||
      (a.applicant_name || a.full_name || '').toLowerCase().includes(q) ||
      (a.applicant_email || a.email || '').toLowerCase().includes(q) ||
      (a.job_title || '').toLowerCase().includes(q) ||
      (a.company_name || '').toLowerCase().includes(q);
    return matchStatus && matchText;
  });
});

const fetchData = async () => {
  try {
    const [jobsRes, appsRes] = await Promise.all([
      api.get('/jobs'),
      api.get('/applications')
    ]);
    jobs.value = jobsRes.data;
    applications.value = appsRes.data;
  } catch (err) {
    console.error('Error fetching dashboard data:', err);
  }
};

const openCreateModal = () => {
  isEditing.value = false;
  editingId.value = null;
  jobForm.value = {
    title: '',
    company_name: '',
    job_type: 'full-time',
    location: '',
    description: '',
    requirements: ''
  };
  showModal.value = true;
};

const openEditModal = (job) => {
  isEditing.value = true;
  editingId.value = job.id;
  jobForm.value = {
    title: job.title,
    company_name: job.company_name,
    job_type: job.job_type,
    location: job.location,
    description: job.description,
    requirements: job.requirements || ''
  };
  showModal.value = true;
};

const saveJob = async () => {
  try {
    if (isEditing.value) {
      await api.put('/jobs/' + editingId.value, jobForm.value);
    } else {
      await api.post('/jobs', jobForm.value);
    }
    showModal.value = false;
    await fetchData();
  } catch (err) {
    alert(err.response?.data?.message || 'เกิดข้อผิดพลาดในการบันทึกข้อมูล');
  }
};

const toggleStatus = async (job) => {
  const newStatus = job.status === 'open' ? 'closed' : 'open';
  try {
    await api.put('/jobs/' + job.id, { ...job, status: newStatus });
    job.status = newStatus;
  } catch (err) {
    alert('ไม่สามารถเปลี่ยนสถานะได้');
  }
};

const deleteJob = async (id) => {
  if (!confirm('ยืนยันการลบประกาศรับสมัครงานนี้?')) return;
  try {
    await api.delete('/jobs/' + id);
    await fetchData();
  } catch (err) {
    alert('ไม่สามารถลบข้อมูลได้');
  }
};

const updateAppStatus = async (id, status) => {
  try {
    await api.put('/applications/' + id + '/status', { status });
    await fetchData();
  } catch (err) {
    alert('ไม่สามารถอัปเดตสถานะใบสมัครได้');
  }
};

onMounted(fetchData);
</script>