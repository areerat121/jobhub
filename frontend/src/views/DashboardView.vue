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