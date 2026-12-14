<template>
  <div class="bg-light min-vh-100 pb-5">
    <!-- Top Admin Header Banner (Full Width) -->
    <div class="text-white pt-4 pb-5 shadow-sm" style="background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 55%, #1d4ed8 100%);">
      <div class="container">
        <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
          <div>
            <div class="d-flex align-items-center gap-2 mb-2">
              <span class="badge rounded-pill px-3 py-1" style="background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.25); font-size: 0.75rem;">
                <i class="bi bi-shield-lock-fill text-warning me-1"></i> SuperAdmin Command Center
              </span>
              <span class="badge rounded-pill bg-success bg-opacity-25 text-info border border-info border-opacity-25" style="font-size: 0.75rem;">
                <i class="bi bi-circle-fill me-1" style="font-size: 0.5rem;"></i> ระบบออนไลน์ปกติ
              </span>
            </div>
            <h2 class="fw-bold mb-1">ศูนย์ควบคุมและบริหารจัดการ JobHub</h2>
            <p class="mb-0 text-white-50" style="font-size: 0.9rem;">
              ติดตามสถิติการรับสมัครงาน คัดกรองผู้สมัคร และจัดการสิทธิ์ผู้ใช้งานแบบเรียลไทม์
            </p>
          </div>

          <div class="d-flex flex-wrap gap-2">
            <router-link to="/users" class="btn btn-light fw-semibold rounded-3 px-3 py-2 shadow-sm">
              <i class="bi bi-people-fill text-primary me-1"></i> จัดการผู้ใช้งาน & สิทธิ์
            </router-link>
            <router-link to="/" class="btn btn-outline-light rounded-3 px-3 py-2">
              <i class="bi bi-box-arrow-up-right me-1"></i> ดูหน้าเว็บฝั่งผู้สมัคร
            </router-link>
          </div>
        </div>

        <!-- 4 KPI Stat Cards (Full Width Grid) -->
        <div class="row g-3">
          <div class="col-12 col-sm-6 col-xl-3">
            <div class="p-3 rounded-4 h-100" style="background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.18);">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <span class="text-white-50 small fw-medium">ตำแหน่งงานทั้งหมด</span>
                <div class="rounded-3 d-flex align-items-center justify-content-center bg-primary" style="width: 38px; height: 38px;">
                  <i class="bi bi-briefcase-fill text-white fs-5"></i>
                </div>
              </div>
              <div class="d-flex align-items-baseline gap-2">
                <h2 class="fw-bold mb-0">{{ jobs.length }}</h2>
                <span class="text-white-50 small">ตำแหน่ง</span>
              </div>
              <div class="mt-2 pt-2 border-top border-white border-opacity-10 d-flex justify-content-between small">
                <span class="text-info"><i class="bi bi-check-circle-fill me-1"></i>เปิดรับ {{ jobs.filter(j => j.status === 'open').length }}</span>
                <span class="text-white-50">ปิดรับ {{ jobs.filter(j => j.status !== 'open').length }}</span>
              </div>
            </div>
          </div>

          <div class="col-12 col-sm-6 col-xl-3">
            <div class="p-3 rounded-4 h-100" style="background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.18);">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <span class="text-white-50 small fw-medium">ใบสมัครงานในระบบ</span>
                <div class="rounded-3 d-flex align-items-center justify-content-center bg-success" style="width: 38px; height: 38px;">
                  <i class="bi bi-file-earmark-person-fill text-white fs-5"></i>
                </div>
              </div>
              <div class="d-flex align-items-baseline gap-2">
                <h2 class="fw-bold mb-0">{{ applications.length }}</h2>
                <span class="text-white-50 small">รายการ</span>
              </div>
              <div class="mt-2 pt-2 border-top border-white border-opacity-10 d-flex justify-content-between small">
                <span class="text-warning"><i class="bi bi-hourglass-split me-1"></i>รอตรวจสอบ {{ applications.filter(a => a.status === 'pending').length }}</span>
                <span class="text-info">ผ่านคัดเลือก {{ applications.filter(a => a.status === 'accepted' || a.status === 'approved').length }}</span>
              </div>
            </div>
          </div>

          <div class="col-12 col-sm-6 col-xl-3">
            <div class="p-3 rounded-4 h-100" style="background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.18);">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <span class="text-white-50 small fw-medium">สัดส่วนหมวดหมู่งาน</span>
                <div class="rounded-3 d-flex align-items-center justify-content-center bg-info" style="width: 38px; height: 38px;">
                  <i class="bi bi-pie-chart-fill text-white fs-5"></i>
                </div>
              </div>
              <div class="d-flex flex-wrap gap-1 my-2">
                <span class="badge bg-primary px-2 py-1">ประจำ {{ jobs.filter(j => j.job_type === 'full-time').length }}</span>
                <span class="badge bg-success px-2 py-1">ฝึกงาน {{ jobs.filter(j => j.job_type === 'internship').length }}</span>
                <span class="badge bg-warning text-dark px-2 py-1">พาร์ทไทม์ {{ jobs.filter(j => j.job_type === 'part-time').length }}</span>
              </div>
              <div class="mt-2 pt-2 border-top border-white border-opacity-10 small text-white-50">
                สมดุลครบทุกประเภทงาน (100%)
              </div>
            </div>
          </div>

          <div class="col-12 col-sm-6 col-xl-3">
            <div class="p-3 rounded-4 h-100" style="background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.18);">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <span class="text-white-50 small fw-medium">องค์กร / บริษัทในระบบ</span>
                <div class="rounded-3 d-flex align-items-center justify-content-center bg-warning text-dark" style="width: 38px; height: 38px;">
                  <i class="bi bi-buildings-fill fs-5"></i>
                </div>
              </div>
              <div class="d-flex align-items-baseline gap-2">
                <h2 class="fw-bold mb-0">{{ new Set(jobs.map(j => j.company_name)).size }}</h2>
                <span class="text-white-50 small">องค์กร</span>
              </div>
              <div class="mt-2 pt-2 border-top border-white border-opacity-10 small text-info">
                <i class="bi bi-geo-alt-fill me-1"></i>ครอบคลุม 4 พื้นที่เป้าหมาย
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Dashboard Content Area -->
    <div class="container" style="margin-top: -28px;">
      <!-- Analytics & Quick Summary Row -->
      <div class="row g-3 mb-4">
        <div class="col-lg-8">
          <div class="card border-0 shadow-sm rounded-4 h-100">
            <div class="card-body p-4">
              <div class="d-flex justify-content-between align-items-center mb-3">
                <div>
                  <h6 class="fw-bold mb-0"><i class="bi bi-bar-chart-line-fill text-primary me-2"></i>การกระจายตำแหน่งงานตามพื้นที่ให้บริการ</h6>
                  <small class="text-muted">แสดงจำนวนประกาศรับสมัครงานแยกตามจังหวัดและรูปแบบการทำงาน</small>
                </div>
                <span class="badge bg-primary bg-opacity-10 text-primary rounded-pill px-3 py-2">อัปเดตเรียลไทม์</span>
              </div>
              <div class="row g-3 mt-1">
                <div class="col-6 col-md-3">
                  <div class="p-3 rounded-3 bg-light border text-center">
                    <div class="text-muted small mb-1">จ.สกลนคร</div>
                    <div class="fs-4 fw-bold text-primary">{{ jobs.filter(j => (j.location || '').includes('สกลนคร')).length }}</div>
                    <div class="progress mt-2" style="height: 5px;">
                      <div class="progress-bar bg-primary" :style="{ width: (jobs.length ? (jobs.filter(j => (j.location || '').includes('สกลนคร')).length / jobs.length * 100) : 0) + '%' }"></div>
                    </div>
                  </div>
                </div>
                <div class="col-6 col-md-3">
                  <div class="p-3 rounded-3 bg-light border text-center">
                    <div class="text-muted small mb-1">จ.ขอนแก่น</div>
                    <div class="fs-4 fw-bold text-success">{{ jobs.filter(j => (j.location || '').includes('ขอนแก่น')).length }}</div>
                    <div class="progress mt-2" style="height: 5px;">
                      <div class="progress-bar bg-success" :style="{ width: (jobs.length ? (jobs.filter(j => (j.location || '').includes('ขอนแก่น')).length / jobs.length * 100) : 0) + '%' }"></div>
                    </div>
                  </div>
                </div>
                <div class="col-6 col-md-3">
                  <div class="p-3 rounded-3 bg-light border text-center">
                    <div class="text-muted small mb-1">กรุงเทพมหานคร</div>
                    <div class="fs-4 fw-bold text-info">{{ jobs.filter(j => (j.location || '').includes('กรุงเทพ')).length }}</div>
                    <div class="progress mt-2" style="height: 5px;">
                      <div class="progress-bar bg-info" :style="{ width: (jobs.length ? (jobs.filter(j => (j.location || '').includes('กรุงเทพ')).length / jobs.length * 100) : 0) + '%' }"></div>
                    </div>
                  </div>
                </div>
                <div class="col-6 col-md-3">
                  <div class="p-3 rounded-3 bg-light border text-center">
                    <div class="text-muted small mb-1">Work from Home</div>
                    <div class="fs-4 fw-bold text-warning">{{ jobs.filter(j => (j.location || '').includes('Home') || (j.location || '').includes('บ้าน')).length }}</div>
                    <div class="progress mt-2" style="height: 5px;">
                      <div class="progress-bar bg-warning" :style="{ width: (jobs.length ? (jobs.filter(j => (j.location || '').includes('Home') || (j.location || '').includes('บ้าน')).length / jobs.length * 100) : 0) + '%' }"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="col-lg-4">
          <div class="card border-0 shadow-sm rounded-4 h-100">
            <div class="card-body p-4 d-flex flex-column justify-content-between">
              <div>
                <h6 class="fw-bold mb-1"><i class="bi bi-lightning-charge-fill text-warning me-1"></i>เมนูด่วนสำหรับผู้ดูแลระบบ</h6>
                <small class="text-muted">เครื่องมือจัดการระบบที่ใช้บ่อย</small>
              </div>
              <div class="d-grid gap-2 my-3">
                <button @click="openCreateModal" class="btn btn-success fw-semibold rounded-3 py-2 text-start px-3">
                  <i class="bi bi-plus-circle-fill me-2"></i> ลงประกาศรับสมัครงานใหม่
                </button>
                <button @click="activeTab = 'applications'" class="btn btn-outline-primary fw-semibold rounded-3 py-2 text-start px-3">
                  <i class="bi bi-person-check-fill me-2"></i> ตรวจสอบใบสมัครงาน ({{ applications.length }})
                </button>
                <router-link to="/users" class="btn btn-outline-dark fw-semibold rounded-3 py-2 text-start px-3">
                  <i class="bi bi-shield-check me-2"></i> กำหนดสิทธิ์ Admin / Staff
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Workspace Card (Original Table & Tabs preserved inside clean Dashboard Card) -->
      <div class="card border-0 shadow-sm rounded-4">
        <div class="card-header bg-white border-bottom p-4 rounded-top-4">
          <div class="d-flex flex-wrap justify-content-between align-items-center gap-3">
            <div>
              <h5 class="fw-bold mb-1">
                <i class="bi bi-kanban-fill text-primary me-2"></i>ระบบจัดการงานและคัดกรองผู้สมัคร
              </h5>
              <p class="text-muted small mb-0">จัดการตำแหน่งงานที่เปิดรับ เปลี่ยนสถานะ และตรวจสอบ Resume ผู้สมัครทั้งหมด</p>
            </div>

            <div class="d-flex flex-wrap align-items-center gap-2">
              <div class="btn-group shadow-sm rounded-3" role="group">
                <button
                  type="button"
                  class="btn fw-semibold px-3 py-2"
                  :class="activeTab === 'jobs' ? 'btn-primary' : 'btn-outline-primary'"
                  @click="activeTab = 'jobs'"
                >
                  <i class="bi bi-briefcase me-1"></i> ประกาศงาน ({{ jobs.length }})
                </button>
                <button
                  type="button"
                  class="btn fw-semibold px-3 py-2"
                  :class="activeTab === 'applications' ? 'btn-primary' : 'btn-outline-primary'"
                  @click="activeTab = 'applications'"
                >
                  <i class="bi bi-file-earmark-text me-1"></i> ใบสมัครงาน ({{ applications.length }})
                </button>
              </div>

              <button v-if="activeTab === 'jobs'" @click="openCreateModal" class="btn btn-success fw-semibold rounded-3 px-3 py-2 shadow-sm">
                <i class="bi bi-plus-circle me-1"></i> ลงประกาศงานใหม่
              </button>
            </div>
          </div>
        </div>

        <div class="card-body p-0"><div v-if="activeTab === 'jobs'">
      <div class="text-end mb-3">
        <button @click="openCreateForm" class="btn btn-success fw-bold">
          <i class="bi bi-plus-circle me-1"></i>ลงประกาศงานใหม่
        </button>
      </div>

      <div v-if="showForm" class="card shadow-sm border-0 p-4 mb-4 bg-light">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <h5 class="fw-bold mb-0">{{ editingId ? 'แก้ไขประกาศงาน #' + editingId : 'ลงประกาศรับสมัครงานใหม่' }}</h5>
          <button @click="showForm = false" class="btn-close"></button>
        </div>
        <form @submit.prevent="saveJob">
          <div class="row g-3">
            <div class="col-md-6">
              <label class="form-label fw-semibold">ชื่อตำแหน่งงาน *</label>
              <input v-model="form.title" type="text" class="form-control" required>
            </div>
            <div class="col-md-6">
              <label class="form-label fw-semibold">ชื่อบริษัท / หน่วยงาน *</label>
              <input v-model="form.company_name" type="text" class="form-control" required>
            </div>
            <div class="col-md-4">
              <label class="form-label fw-semibold">ประเภทงาน *</label>
              <select v-model="form.job_type" class="form-select">
                <option value="full-time">งานประจำ (Full-time)</option>
                <option value="part-time">งานพาร์ทไทม์ (Part-time)</option>
                <option value="internship">นักศึกษาฝึกงาน (Internship)</option>
              </select>
            </div>
            <div class="col-md-4">
              <label class="form-label fw-semibold">สถานที่ปฏิบัติงาน *</label>
              <input v-model="form.location" type="text" class="form-control" required>
            </div>
            <div class="col-md-4">
              <label class="form-label fw-semibold">เงินเดือน / เบี้ยเลี้ยง</label>
              <input v-model="form.salary_or_allowance" type="text" class="form-control" placeholder="เช่น 25,000 บาท หรือ 300 บาท/วัน">
            </div>
            <div class="col-12">
              <label class="form-label fw-semibold">รายละเอียดงาน *</label>
              <textarea v-model="form.description" rows="3" class="form-control" required></textarea>
            </div>
            <div class="col-12">
              <label class="form-label fw-semibold">คุณสมบัติผู้สมัคร (Requirements)</label>
              <textarea v-model="form.requirements" rows="3" class="form-control" placeholder="ระบุวุฒิการศึกษา ทักษะ หรือประสบการณ์ที่ต้องการ..."></textarea>
            </div>
          </div>
          <div class="mt-3 d-flex gap-2">
            <button type="submit" class="btn btn-primary fw-bold">
              <i class="bi bi-save me-1"></i>{{ editingId ? 'บันทึกการแก้ไข' : 'เผยแพร่ประกาศงาน' }}
            </button>
            <button type="button" @click="showForm = false" class="btn btn-outline-secondary">ยกเลิก</button>
          </div>
        </form>
      </div>

      <div class="card shadow-sm border-0">
        <div class="table-responsive">
          <table class="table table-hover align-middle mb-0">
            <thead class="table-light">
              <tr>
                <th class="ps-4">ID</th>
                <th>ตำแหน่งงาน / บริษัท</th>
                <th>ประเภท</th>
                <th>สถานที่</th>
                <th>สถานะ</th>
                <th class="text-end pe-4">จัดการ</th>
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
                    {{ job.status === 'open' ? 'เปิดรับสมัคร' : 'ปิดรับสมัคร' }}
                  </button>
                </td>
                <td class="text-end pe-4">
                  <router-link :to="`/jobs/${job.id}`" class="btn btn-sm btn-outline-primary me-1" title="ดูหน้างาน">
                    <i class="bi bi-eye"></i>
                  </router-link>
                  <button @click="openEditForm(job)" class="btn btn-sm btn-outline-warning me-1" title="แก้ไข">
                    <i class="bi bi-pencil"></i> แก้ไข
                  </button>
                  <button @click="deleteJob(job)" class="btn btn-sm btn-outline-danger" title="ลบ">
                    <i class="bi bi-trash"></i> ลบ
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- แท็บที่ 2: จัดการใบสมัครงาน (ATS) -->
    <div v-if="activeTab === 'applications'" class="card shadow-sm border-0">
      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-light">
            <tr>
              <th class="ps-4">ผู้สมัคร</th>
              <th>ตำแหน่งที่สมัคร</th>
              <th>ข้อความแนะนำตัว</th>
              <th>ไฟล์ Resume</th>
              <th>สถานะปัจจุบัน</th>
              <th class="pe-4" style="width: 190px;">เปลี่ยนผลการพิจารณา</th>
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
                  <i class="bi bi-file-earmark-pdf me-1"></i>ดู Resume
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
                  <option value="pending">รอพิจารณา (pending)</option>
                  <option value="interview">นัดสัมภาษณ์ (interview)</option>
                  <option value="accepted">ผ่านการคัดเลือก (accepted)</option>
                  <option value="rejected">ไม่ผ่านการคัดเลือก (rejected)</option>
                </select>
              </td>
            </tr>
            <tr v-if="applications.length === 0">
              <td colspan="6" class="text-center py-5 text-muted">ยังไม่มีผู้ยื่นใบสมัครงานในระบบ</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>

        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import { useAuthStore } from '../stores/auth';

const auth = useAuthStore();
const activeTab = ref('jobs');
const jobs = ref([]);
const applications = ref([]);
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
    alert('ไม่สามารถโหลดข้อมูลประกาศงานได้');
  }
};

const fetchApplications = async () => {
  try {
    const res = await axios.get('http://localhost:5090/api/applications', {
      headers: { Authorization: `Bearer ${auth.token}` }
    });
    applications.value = res.data;
  } catch (err) {
    alert('ไม่สามารถโหลดข้อมูลใบสมัครงานได้');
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
    alert('อัปเดตสถานะผู้สมัครเรียบร้อยแล้ว');
  } catch (err) {
    alert('อัปเดตสถานะไม่สำเร็จ');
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
      alert('แก้ไขประกาศงานเรียบร้อยแล้ว');
    } else {
      await axios.post('http://localhost:5090/api/jobs', form.value, {
        headers: { Authorization: `Bearer ${auth.token}` }
      });
      alert('ลงประกาศงานใหม่เรียบร้อยแล้ว');
    }
    showForm.value = false;
    editingId.value = null;
    fetchAllJobs();
  } catch (err) {
    alert(err.response?.data?.message || 'บันทึกข้อมูลไม่สำเร็จ');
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
    alert('เปลี่ยนสถานะไม่สำเร็จ');
  }
};

const deleteJob = async (job) => {
  if (!confirm(`ยืนยันการลบประกาศงาน "${job.title}" ใช่หรือไม่?`)) return;
  try {
    await axios.delete(`http://localhost:5090/api/jobs/${job.id}`, {
      headers: { Authorization: `Bearer ${auth.token}` }
    });
    jobs.value = jobs.value.filter(j => j.id !== job.id);
    alert('ลบประกาศงานสำเร็จ');
  } catch (err) {
    alert('ลบประกาศงานไม่สำเร็จ');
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
      <i class="bi bi-arrow-left me-1"></i>กลับหน้ารวมประกาศงาน
    </router-link>
    <div class="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
      <!-- SuperAdmin Executive KPI Command Center -->
    <div class="mb-4 p-4 rounded-4 text-white shadow-sm" style="background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 60%, #2563eb 100%);">
      <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div>
          <span class="badge rounded-pill px-3 py-1 mb-2" style="background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.25); font-size: 0.75rem;">
            <i class="bi bi-shield-lock-fill me-1 text-warning"></i> ศูนย์ควบคุมผู้ดูแลระบบ (SuperAdmin Command Center)
          </span>
          <h3 class="fw-bold mb-1">ภาพรวมระบบ JobHub Platform</h3>
          <p class="mb-0 text-white-50" style="font-size: 0.88rem;">บริหารจัดการประกาศรับสมัครงาน คัดกรองผู้สมัคร และกำหนดสิทธิ์ผู้ใช้งานในที่เดียว</p>
        </div>
        <div class="d-flex gap-2">
          <router-link to="/users" class="btn btn-light fw-semibold rounded-3 px-3 py-2 shadow-sm" style="font-size: 0.85rem;">
            <i class="bi bi-people-fill text-primary me-1"></i> จัดการผู้ใช้งาน & สิทธิ์
          </router-link>
          <router-link to="/" class="btn btn-outline-light rounded-3 px-3 py-2" style="font-size: 0.85rem;">
            <i class="bi bi-eye me-1"></i> ดูหน้าเว็บฝั่งผู้สมัคร
          </router-link>
        </div>
      </div>

      <div class="row g-3">
        <div class="col-6 col-lg-3">
          <div class="p-3 rounded-4 h-100" style="background: rgba(255,255,255,0.1); backdrop-filter: blur(8px); border: 1px solid rgba(255,255,255,0.18);">
            <div class="d-flex justify-content-between align-items-start mb-2">
              <span class="text-white-50" style="font-size: 0.8rem;">ตำแหน่งงานทั้งหมด</span>
              <span class="rounded-3 d-flex align-items-center justify-content-center bg-primary bg-opacity-50" style="width: 32px; height: 32px;">
                <i class="bi bi-briefcase-fill text-white"></i>
              </span>
            </div>
            <div class="fs-3 fw-bold">{{ jobs.length }} <span class="fs-6 fw-normal text-white-50">ตำแหน่ง</span></div>
            <div class="mt-1 text-info" style="font-size: 0.75rem;">
              <i class="bi bi-check-circle-fill me-1"></i>เปิดรับสมัคร {{ jobs.filter(j => j.status === 'open').length }} ตำแหน่ง
            </div>
          </div>
        </div>

        <div class="col-6 col-lg-3">
          <div class="p-3 rounded-4 h-100" style="background: rgba(255,255,255,0.1); backdrop-filter: blur(8px); border: 1px solid rgba(255,255,255,0.18);">
            <div class="d-flex justify-content-between align-items-start mb-2">
              <span class="text-white-50" style="font-size: 0.8rem;">ใบสมัครงานในระบบ</span>
              <span class="rounded-3 d-flex align-items-center justify-content-center bg-success bg-opacity-50" style="width: 32px; height: 32px;">
                <i class="bi bi-file-earmark-person-fill text-white"></i>
              </span>
            </div>
            <div class="fs-3 fw-bold">{{ applications.length }} <span class="fs-6 fw-normal text-white-50">รายการ</span></div>
            <div class="mt-1 text-warning" style="font-size: 0.75rem;">
              <i class="bi bi-hourglass-split me-1"></i>รอตรวจสอบ {{ applications.filter(a => a.status === 'pending').length }} รายการ
            </div>
          </div>
        </div>

        <div class="col-6 col-lg-3">
          <div class="p-3 rounded-4 h-100" style="background: rgba(255,255,255,0.1); backdrop-filter: blur(8px); border: 1px solid rgba(255,255,255,0.18);">
            <div class="d-flex justify-content-between align-items-start mb-2">
              <span class="text-white-50" style="font-size: 0.8rem;">สัดส่วนประเภทงาน</span>
              <span class="rounded-3 d-flex align-items-center justify-content-center bg-info bg-opacity-50" style="width: 32px; height: 32px;">
                <i class="bi bi-pie-chart-fill text-white"></i>
              </span>
            </div>
            <div class="d-flex flex-wrap gap-1 mt-2">
              <span class="badge bg-primary">ประจำ {{ jobs.filter(j => j.job_type === 'full-time').length }}</span>
              <span class="badge bg-success">ฝึกงาน {{ jobs.filter(j => j.job_type === 'internship').length }}</span>
              <span class="badge bg-warning text-dark">พาร์ทไทม์ {{ jobs.filter(j => j.job_type === 'part-time').length }}</span>
            </div>
            <div class="mt-2 text-white-50" style="font-size: 0.74rem;">กระจายครบทุกหมวดหมู่</div>
          </div>
        </div>

        <div class="col-6 col-lg-3">
          <div class="p-3 rounded-4 h-100" style="background: rgba(255,255,255,0.1); backdrop-filter: blur(8px); border: 1px solid rgba(255,255,255,0.18);">
            <div class="d-flex justify-content-between align-items-start mb-2">
              <span class="text-white-50" style="font-size: 0.8rem;">องค์กร / บริษัทพันธมิตร</span>
              <span class="rounded-3 d-flex align-items-center justify-content-center bg-warning bg-opacity-50" style="width: 32px; height: 32px;">
                <i class="bi bi-buildings-fill text-white"></i>
              </span>
            </div>
            <div class="fs-3 fw-bold">{{ new Set(jobs.map(j => j.company_name)).size }} <span class="fs-6 fw-normal text-white-50">แห่ง</span></div>
            <div class="mt-1 text-success" style="font-size: 0.75rem;">
              <i class="bi bi-graph-up-arrow me-1"></i>ระบบทำงานปกติ 100%
            </div>
          </div>
        </div>
      </div>
    </div>
<div>
        <h3 class="fw-bold mb-1"><i class="bi bi-speedometer2 text-success me-2"></i>ระบบจัดการงานและคัดกรองผู้สมัคร</h3>
        <p class="text-muted mb-0">จัดการตำแหน่งงานที่เปิดรับ และตรวจสอบ Resume ผู้สมัครทั้งหมด</p>
      </div>
      <div class="btn-group">
        <button
          @click="activeTab = 'jobs'"
          class="btn"
          :class="activeTab === 'jobs' ? 'btn-success fw-bold' : 'btn-outline-success'"
        >
          <i class="bi bi-megaphone me-1"></i>ประกาศงาน ({{ jobs.length }})
        </button>
        <button
          @click="activeTab = 'applications'"
          class="btn"
          :class="activeTab === 'applications' ? 'btn-primary fw-bold' : 'btn-outline-primary'"
        >
          <i class="bi bi-file-earmark-person me-1"></i>ใบสมัครงาน ({{ applications.length }})
        </button>
      </div>
    </div>

    <!-- แท็บที่ 1: จัดการประกาศงาน -->
    <div v-if="activeTab === 'jobs'">
      <div class="text-end mb-3">
        <button @click="openCreateForm" class="btn btn-success fw-bold">
          <i class="bi bi-plus-circle me-1"></i>ลงประกาศงานใหม่
        </button>
      </div>

      <div v-if="showForm" class="card shadow-sm border-0 p-4 mb-4 bg-light">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <h5 class="fw-bold mb-0">{{ editingId ? 'แก้ไขประกาศงาน #' + editingId : 'ลงประกาศรับสมัครงานใหม่' }}</h5>
          <button @click="showForm = false" class="btn-close"></button>
        </div>
        <form @submit.prevent="saveJob">
          <div class="row g-3">
            <div class="col-md-6">
              <label class="form-label fw-semibold">ชื่อตำแหน่งงาน *</label>
              <input v-model="form.title" type="text" class="form-control" required>
            </div>
            <div class="col-md-6">
              <label class="form-label fw-semibold">ชื่อบริษัท / หน่วยงาน *</label>
              <input v-model="form.company_name" type="text" class="form-control" required>
            </div>
            <div class="col-md-4">
              <label class="form-label fw-semibold">ประเภทงาน *</label>
              <select v-model="form.job_type" class="form-select">
                <option value="full-time">งานประจำ (Full-time)</option>
                <option value="part-time">งานพาร์ทไทม์ (Part-time)</option>
                <option value="internship">นักศึกษาฝึกงาน (Internship)</option>
              </select>
            </div>
            <div class="col-md-4">
              <label class="form-label fw-semibold">สถานที่ปฏิบัติงาน *</label>
              <input v-model="form.location" type="text" class="form-control" required>
            </div>
            <div class="col-md-4">
              <label class="form-label fw-semibold">เงินเดือน / เบี้ยเลี้ยง</label>
              <input v-model="form.salary_or_allowance" type="text" class="form-control" placeholder="เช่น 25,000 บาท หรือ 300 บาท/วัน">
            </div>
            <div class="col-12">
              <label class="form-label fw-semibold">รายละเอียดงาน *</label>
              <textarea v-model="form.description" rows="3" class="form-control" required></textarea>
            </div>
            <div class="col-12">
              <label class="form-label fw-semibold">คุณสมบัติผู้สมัคร (Requirements)</label>
              <textarea v-model="form.requirements" rows="3" class="form-control" placeholder="ระบุวุฒิการศึกษา ทักษะ หรือประสบการณ์ที่ต้องการ..."></textarea>
            </div>
          </div>
          <div class="mt-3 d-flex gap-2">
            <button type="submit" class="btn btn-primary fw-bold">
              <i class="bi bi-save me-1"></i>{{ editingId ? 'บันทึกการแก้ไข' : 'เผยแพร่ประกาศงาน' }}
            </button>
            <button type="button" @click="showForm = false" class="btn btn-outline-secondary">ยกเลิก</button>
          </div>
        </form>
      </div>

      <div class="card shadow-sm border-0">
        <div class="table-responsive">
          <table class="table table-hover align-middle mb-0">
            <thead class="table-light">
              <tr>
                <th class="ps-4">ID</th>
                <th>ตำแหน่งงาน / บริษัท</th>
                <th>ประเภท</th>
                <th>สถานที่</th>
                <th>สถานะ</th>
                <th class="text-end pe-4">จัดการ</th>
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
                    {{ job.status === 'open' ? 'เปิดรับสมัคร' : 'ปิดรับสมัคร' }}
                  </button>
                </td>
                <td class="text-end pe-4">
                  <router-link :to="`/jobs/${job.id}`" class="btn btn-sm btn-outline-primary me-1" title="ดูหน้างาน">
                    <i class="bi bi-eye"></i>
                  </router-link>
                  <button @click="openEditForm(job)" class="btn btn-sm btn-outline-warning me-1" title="แก้ไข">
                    <i class="bi bi-pencil"></i> แก้ไข
                  </button>
                  <button @click="deleteJob(job)" class="btn btn-sm btn-outline-danger" title="ลบ">
                    <i class="bi bi-trash"></i> ลบ
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- แท็บที่ 2: จัดการใบสมัครงาน (ATS) -->
    <div v-if="activeTab === 'applications'" class="card shadow-sm border-0">
      <div class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-light">
            <tr>
              <th class="ps-4">ผู้สมัคร</th>
              <th>ตำแหน่งที่สมัคร</th>
              <th>ข้อความแนะนำตัว</th>
              <th>ไฟล์ Resume</th>
              <th>สถานะปัจจุบัน</th>
              <th class="pe-4" style="width: 190px;">เปลี่ยนผลการพิจารณา</th>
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
                  <i class="bi bi-file-earmark-pdf me-1"></i>ดู Resume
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
                  <option value="pending">รอพิจารณา (pending)</option>
                  <option value="interview">นัดสัมภาษณ์ (interview)</option>
                  <option value="accepted">ผ่านการคัดเลือก (accepted)</option>
                  <option value="rejected">ไม่ผ่านการคัดเลือก (rejected)</option>
                </select>
              </td>
            </tr>
            <tr v-if="applications.length === 0">
              <td colspan="6" class="text-center py-5 text-muted">ยังไม่มีผู้ยื่นใบสมัครงานในระบบ</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>