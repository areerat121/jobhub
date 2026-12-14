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
              <div class="fs-2 fw-bold text-dark">{{ applications.filter(a => a.status === 'pending').length }} <span class="fs-6 fw-normal text-muted">รายการ</span></div>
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

        <!-- Search & Category Filter Toolbar -->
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

        <!-- Applications Table -->
        <div v-if="activeTab === 'applications'" class="bg-white rounded-4 border shadow-sm overflow-hidden">
          <div class="table-responsive">
            <table class="table table-hover align-middle mb-0">
              <thead class="bg-light text-muted small">
                <tr>
                  <th class="ps-4 py-3">ผู้สมัคร</th>
                  <th class="py-3">ตำแหน่งที่สมัคร</th>
                  <th class="py-3">Resume / เอกสาร</th>
                  <th class="py-3">สถานะ</th>
                  <th class="pe-4 py-3 text-end">อัปเดตสถานะ</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="app in applications" :key="app.id">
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
                    <div class="btn-group btn-group-sm">
                      <button @click="updateAppStatus(app.id, 'accepted')" class="btn btn-outline-success">นัดสัมภาษณ์ / รับเข้าทำงาน</button>
                      <button @click="updateAppStatus(app.id, 'rejected')" class="btn btn-outline-danger">ปฏิเสธ</button>
                    </div>
                  </td>
                </tr>
                <tr v-if="applications.length === 0">
                  <td colspan="5" class="text-center py-5 text-muted">ยังไม่มีรายการใบสมัครงานในระบบ</td>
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
import { useAuthStore } from '../stores/auth';

const auth = useAuthStore();
const activeTab = ref('jobs');
const jobs = ref([]);
const searchQuery = ref('');
const filterType = ref('all');
const filteredJobs = computed(() => {
  return jobs.value.filter(j => {
    const matchType = filterType.value === 'all' || j.job_type === filterType.value;
    const q = searchQuery.value.toLowerCase().trim();
    const matchText = !q || (j.title || '').toLowerCase().includes(q) || (j.company_name || '').toLowerCase().includes(q) || (j.location || '').toLowerCase().includes(q);
    return matchType && matchText;
  });
});const applications = ref([]);
const editingId = ref(null);
const showForm = ref(false);

const emptyForm = () => ({
  title: '',
  company_name: '',
  job_type: 'full-time',
  location: '',
  salary_or_allowance: '',
  description: '',
  requirements: '',
  status: 'open'
});

const form = ref(emptyForm());

const fetchAllJobs = async () => {
  try {
    const res = await axios.get('http://localhost:5090/api/jobs/admin/all', {
      headers: { Authorization: `Bearer ${auth.token}` }
    });
    jobs.value = res.data;
  } catch (err) {
    alert('เนเธกเนเธชเธฒเธกเธฒเธฃเธ–เนเธซเธฅเธ”เธเนเธญเธกเธนเธฅเธเธฃเธฐเธเธฒเธจเธเธฒเธเนเธ”เน');
  }
};

const fetchApplications = async () => {
  try {
    const res = await axios.get('http://localhost:5090/api/applications', {
      headers: { Authorization: `Bearer ${auth.token}` }
    });
    applications.value = res.data;
  } catch (err) {
    alert('เนเธกเนเธชเธฒเธกเธฒเธฃเธ–เนเธซเธฅเธ”เธเนเธญเธกเธนเธฅเนเธเธชเธกเธฑเธเธฃเธเธฒเธเนเธ”เน');
  }
};

const updateAppStatus = async (app, newStatus) => {
  try {
    await axios.put(
      `http://localhost:5090/api/applications/${app.id}/status`,
      { status: newStatus },
      { headers: { Authorization: `Bearer ${auth.token}` } }
    );
    app.status = newStatus;
    alert('เธญเธฑเธเน€เธ”เธ•เธชเธ–เธฒเธเธฐเธเธนเนเธชเธกเธฑเธเธฃเน€เธฃเธตเธขเธเธฃเนเธญเธขเนเธฅเนเธง');
  } catch (err) {
    alert('เธญเธฑเธเน€เธ”เธ•เธชเธ–เธฒเธเธฐเนเธกเนเธชเธณเน€เธฃเนเธ');
  }
};

const openCreateForm = () => {
  editingId.value = null;
  form.value = emptyForm();
  showForm.value = true;
};

const openEditForm = (job) => {
  editingId.value = job.id;
  form.value = { ...job };
  showForm.value = true;
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const saveJob = async () => {
  try {
    if (editingId.value) {
      await axios.put(`http://localhost:5090/api/jobs/${editingId.value}`, form.value, {
        headers: { Authorization: `Bearer ${auth.token}` }
      });
      alert('เนเธเนเนเธเธเธฃเธฐเธเธฒเธจเธเธฒเธเน€เธฃเธตเธขเธเธฃเนเธญเธขเนเธฅเนเธง');
    } else {
      await axios.post('http://localhost:5090/api/jobs', form.value, {
        headers: { Authorization: `Bearer ${auth.token}` }
      });
      alert('เธฅเธเธเธฃเธฐเธเธฒเธจเธเธฒเธเนเธซเธกเนเน€เธฃเธตเธขเธเธฃเนเธญเธขเนเธฅเนเธง');
    }
    showForm.value = false;
    editingId.value = null;
    fetchAllJobs();
  } catch (err) {
    alert(err.response?.data?.message || 'เธเธฑเธเธ—เธถเธเธเนเธญเธกเธนเธฅเนเธกเนเธชเธณเน€เธฃเนเธ');
  }
};

const toggleStatus = async (job) => {
  const newStatus = job.status === 'open' ? 'closed' : 'open';
  try {
    await axios.put(
      `http://localhost:5090/api/jobs/${job.id}`,
      { ...job, status: newStatus },
      { headers: { Authorization: `Bearer ${auth.token}` } }
    );
    job.status = newStatus;
  } catch (err) {
    alert('เน€เธเธฅเธตเนเธขเธเธชเธ–เธฒเธเธฐเนเธกเนเธชเธณเน€เธฃเนเธ');
  }
};

const deleteJob = async (job) => {
  if (!confirm(`เธขเธทเธเธขเธฑเธเธเธฒเธฃเธฅเธเธเธฃเธฐเธเธฒเธจเธเธฒเธ "${job.title}" เนเธเนเธซเธฃเธทเธญเนเธกเน?`)) return;
  try {
    await axios.delete(`http://localhost:5090/api/jobs/${job.id}`, {
      headers: { Authorization: `Bearer ${auth.token}` }
    });
    jobs.value = jobs.value.filter(j => j.id !== job.id);
    alert('เธฅเธเธเธฃเธฐเธเธฒเธจเธเธฒเธเธชเธณเน€เธฃเนเธ');
  } catch (err) {
    alert('เธฅเธเธเธฃเธฐเธเธฒเธจเธเธฒเธเนเธกเนเธชเธณเน€เธฃเนเธ');
  }
};

const appStatusBadge = (status) => {
  switch (status) {
    case 'interview': return 'bg-warning text-dark';
    case 'accepted': return 'bg-success';
    case 'rejected': return 'bg-danger';
    default: return 'bg-secondary';
  }
};

onMounted(() => {
  fetchAllJobs();
  fetchApplications();
});
</script>

<template>
  <div class="container py-5">
    <router-link to="/" class="btn btn-outline-secondary btn-sm mb-4">
      <i class="bi bi-arrow-left me-1"></i>เธเธฅเธฑเธเธซเธเนเธฒเธฃเธงเธกเธเธฃเธฐเธเธฒเธจเธเธฒเธ
    </router-link>
    <div class="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
      <div>
        <h3 class="fw-bold mb-1"><i class="bi bi-speedometer2 text-success me-2"></i>เธฃเธฐเธเธเธเธฑเธ”เธเธฒเธฃเธเธฒเธเนเธฅเธฐเธเธฑเธ”เธเธฃเธญเธเธเธนเนเธชเธกเธฑเธเธฃ</h3>
        <p class="text-muted mb-0">เธเธฑเธ”เธเธฒเธฃเธ•เธณเนเธซเธเนเธเธเธฒเธเธ—เธตเนเน€เธเธดเธ”เธฃเธฑเธ เนเธฅเธฐเธ•เธฃเธงเธเธชเธญเธ Resume เธเธนเนเธชเธกเธฑเธเธฃเธ—เธฑเนเธเธซเธกเธ”</p>
      </div>
      <div class="btn-group">
        <button
          @click="activeTab = 'jobs'"
          class="btn"
          :class="activeTab === 'jobs' ? 'btn-success fw-bold' : 'btn-outline-success'"
        >
          <i class="bi bi-megaphone me-1"></i>เธเธฃเธฐเธเธฒเธจเธเธฒเธ ({{ jobs.length }})
        </button>
        <button
          @click="activeTab = 'applications'"
          class="btn"
          :class="activeTab === 'applications' ? 'btn-primary fw-bold' : 'btn-outline-primary'"
        >
          <i class="bi bi-file-earmark-person me-1"></i>เนเธเธชเธกเธฑเธเธฃเธเธฒเธ ({{ applications.length }})
        </button>
      </div>
    </div>

    <!-- เนเธ—เนเธเธ—เธตเน 1: เธเธฑเธ”เธเธฒเธฃเธเธฃเธฐเธเธฒเธจเธเธฒเธ -->
    <div v-if="activeTab === 'jobs'">
      <div class="text-end mb-3">
        <button @click="openCreateForm" class="btn btn-success fw-bold">
          <i class="bi bi-plus-circle me-1"></i>เธฅเธเธเธฃเธฐเธเธฒเธจเธเธฒเธเนเธซเธกเน
        </button>
      </div>

      <div v-if="showForm" class="card shadow-sm border-0 p-4 mb-4 bg-light">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <h5 class="fw-bold mb-0">{{ editingId ? 'เนเธเนเนเธเธเธฃเธฐเธเธฒเธจเธเธฒเธ #' + editingId : 'เธฅเธเธเธฃเธฐเธเธฒเธจเธฃเธฑเธเธชเธกเธฑเธเธฃเธเธฒเธเนเธซเธกเน' }}</h5>
          <button @click="showForm = false" class="btn-close"></button>
        </div>
        <form @submit.prevent="saveJob">
          <div class="row g-3">
            <div class="col-md-6">
              <label class="form-label fw-semibold">เธเธทเนเธญเธ•เธณเนเธซเธเนเธเธเธฒเธ *</label>
              <input v-model="form.title" type="text" class="form-control" required>
            </div>
            <div class="col-md-6">
              <label class="form-label fw-semibold">เธเธทเนเธญเธเธฃเธดเธฉเธฑเธ— / เธซเธเนเธงเธขเธเธฒเธ *</label>
              <input v-model="form.company_name" type="text" class="form-control" required>
            </div>
            <div class="col-md-4">
              <label class="form-label fw-semibold">เธเธฃเธฐเน€เธ เธ—เธเธฒเธ *</label>
              <select v-model="form.job_type" class="form-select">
                <option value="full-time">เธเธฒเธเธเธฃเธฐเธเธณ (Full-time)</option>
                <option value="part-time">เธเธฒเธเธเธฒเธฃเนเธ—เนเธ—เธกเน (Part-time)</option>
                <option value="internship">เธเธฑเธเธจเธถเธเธฉเธฒเธเธถเธเธเธฒเธ (Internship)</option>
              </select>
            </div>
            <div class="col-md-4">
              <label class="form-label fw-semibold">เธชเธ–เธฒเธเธ—เธตเนเธเธเธดเธเธฑเธ•เธดเธเธฒเธ *</label>
              <input v-model="form.location" type="text" class="form-control" required>
            </div>
            <div class="col-md-4">
              <label class="form-label fw-semibold">เน€เธเธดเธเน€เธ”เธทเธญเธ / เน€เธเธตเนเธขเน€เธฅเธตเนเธขเธ</label>
              <input v-model="form.salary_or_allowance" type="text" class="form-control" placeholder="เน€เธเนเธ 25,000 เธเธฒเธ— เธซเธฃเธทเธญ 300 เธเธฒเธ—/เธงเธฑเธ">
            </div>
            <div class="col-12">
              <label class="form-label fw-semibold">เธฃเธฒเธขเธฅเธฐเน€เธญเธตเธขเธ”เธเธฒเธ *</label>
              <textarea v-model="form.description" rows="3" class="form-control" required></textarea>
            </div>
            <div class="col-12">
              <label class="form-label fw-semibold">เธเธธเธ“เธชเธกเธเธฑเธ•เธดเธเธนเนเธชเธกเธฑเธเธฃ (Requirements)</label>
              <textarea v-model="form.requirements" rows="3" class="form-control" placeholder="เธฃเธฐเธเธธเธงเธธเธ’เธดเธเธฒเธฃเธจเธถเธเธฉเธฒ เธ—เธฑเธเธฉเธฐ เธซเธฃเธทเธญเธเธฃเธฐเธชเธเธเธฒเธฃเธ“เนเธ—เธตเนเธ•เนเธญเธเธเธฒเธฃ..."></textarea>
            </div>
          </div>
          <div class="mt-3 d-flex gap-2">
            <button type="submit" class="btn btn-primary fw-bold">
              <i class="bi bi-save me-1"></i>{{ editingId ? 'เธเธฑเธเธ—เธถเธเธเธฒเธฃเนเธเนเนเธ' : 'เน€เธเธขเนเธเธฃเนเธเธฃเธฐเธเธฒเธจเธเธฒเธ' }}
            </button>
            <button type="button" @click="showForm = false" class="btn btn-outline-secondary">เธขเธเน€เธฅเธดเธ</button>
          </div>
        </form>
      </div>

      <div class="card shadow-sm border-0">
        <div class="table-responsive">
          <table class="table table-hover align-middle mb-0">
            <thead class="table-light">
              <tr>
                <th class="ps-4">ID</th>
                <th>เธ•เธณเนเธซเธเนเธเธเธฒเธ / เธเธฃเธดเธฉเธฑเธ—</th>
                <th>เธเธฃเธฐเน€เธ เธ—</th>
                <th>เธชเธ–เธฒเธเธ—เธตเน</th>
                <th>เธชเธ–เธฒเธเธฐ</th>
                <th class="text-end pe-4">เธเธฑเธ”เธเธฒเธฃ</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="job in jobs" :key="job.id">
                <td class="ps-4 fw-bold">#{{ job.id }}</td>
                <td>
                  <div class="fw-bold">{{ job.title }}</div>
                  <div class="small text-muted">{{ job.company_name }}</div>
                </td>
                <td>
                  <span class="badge" :class="job.job_type === 'internship' ? 'bg-success' : 'bg-info text-dark'">
                    {{ job.job_type }}
                  </span>
                </td>
                <td>{{ job.location }}</td>
                <td>
                  <button
                    @click="toggleStatus(job)"
                    class="btn btn-sm"
                    :class="job.status === 'open' ? 'btn-success' : 'btn-secondary'"
                  >
                    {{ job.status === 'open' ? 'เน€เธเธดเธ”เธฃเธฑเธเธชเธกเธฑเธเธฃ' : 'เธเธดเธ”เธฃเธฑเธเธชเธกเธฑเธเธฃ' }}
                  </button>
                </td>
                <td class="text-end pe-4">
                  <router-link :to="`/jobs/${job.id}`" class="btn btn-sm btn-outline-primary me-1" title="เธ”เธนเธซเธเนเธฒเธเธฒเธ">
                    <i class="bi bi-eye"></i>
                  </router-link>
                  <button @click="openEditForm(job)" class="btn btn-sm btn-outline-warning me-1" title="เนเธเนเนเธ">
                    <i class="bi bi-pencil"></i> เนเธเนเนเธ
                  </button>
                  <button @click="deleteJob(job)" class="btn btn-sm btn-outline-danger" title="เธฅเธ">
                    <i class="bi bi-trash"></i> เธฅเธ
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- เนเธ—เนเธเธ—เธตเน 2: เธเธฑเธ”เธเธฒเธฃเนเธเธชเธกเธฑเธเธฃเธเธฒเธ (ATS) -->
    <div v-if="activeTab === 'applications'" class="card shadow-sm border-0">
      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-light">
            <tr>
              <th class="ps-4">เธเธนเนเธชเธกเธฑเธเธฃ</th>
              <th>เธ•เธณเนเธซเธเนเธเธ—เธตเนเธชเธกเธฑเธเธฃ</th>
              <th>เธเนเธญเธเธงเธฒเธกเนเธเธฐเธเธณเธ•เธฑเธง</th>
              <th>เนเธเธฅเน Resume</th>
              <th>เธชเธ–เธฒเธเธฐเธเธฑเธเธเธธเธเธฑเธ</th>
              <th class="pe-4" style="width: 190px;">เน€เธเธฅเธตเนเธขเธเธเธฅเธเธฒเธฃเธเธดเธเธฒเธฃเธ“เธฒ</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="app in applications" :key="app.id">
              <td class="ps-4">
                <div class="fw-bold">{{ app.applicant_name }}</div>
                <div class="small text-muted">{{ app.applicant_email }}</div>
                <div v-if="app.phone" class="small text-primary fw-semibold mt-1">
                  <i class="bi bi-telephone-fill me-1"></i>{{ app.phone }}
                </div>
              </td>
              <td>
                <div class="fw-semibold">{{ app.job_title }}</div>
                <div class="small text-muted">{{ app.company_name }}</div>
              </td>
              <td class="small" style="max-width: 240px;">{{ app.cover_letter || '-' }}</td>
              <td>
                <a
                  :href="`http://localhost:5090${app.resume_url}`"
                  target="_blank"
                  class="btn btn-sm btn-outline-primary"
                >
                  <i class="bi bi-file-earmark-pdf me-1"></i>เธ”เธน Resume
                </a>
              </td>
              <td>
                <span class="badge" :class="appStatusBadge(app.status)">{{ app.status }}</span>
              </td>
              <td class="pe-4">
                <select
                  class="form-select form-select-sm"
                  :value="app.status"
                  @change="updateAppStatus(app, $event.target.value)"
                >
                  <option value="pending">เธฃเธญเธเธดเธเธฒเธฃเธ“เธฒ (pending)</option>
                  <option value="interview">เธเธฑเธ”เธชเธฑเธกเธ เธฒเธฉเธ“เน (interview)</option>
                  <option value="accepted">เธเนเธฒเธเธเธฒเธฃเธเธฑเธ”เน€เธฅเธทเธญเธ (accepted)</option>
                  <option value="rejected">เนเธกเนเธเนเธฒเธเธเธฒเธฃเธเธฑเธ”เน€เธฅเธทเธญเธ (rejected)</option>
                </select>
              </td>
            </tr>
            <tr v-if="applications.length === 0">
              <td colspan="6" class="text-center py-5 text-muted">เธขเธฑเธเนเธกเนเธกเธตเธเธนเนเธขเธทเนเธเนเธเธชเธกเธฑเธเธฃเธเธฒเธเนเธเธฃเธฐเธเธ</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
