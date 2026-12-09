<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import axios from 'axios';
import { useAuthStore } from '../stores/auth';

const route = useRoute();
const router = useRouter();
const auth = useAuthStore();

const job = ref(null);
const loading = ref(true);
const phone = ref('');
const resumeFile = ref(null);
const coverLetter = ref('');
const submitting = ref(false);

const fetchJob = async () => {
  loading.value = true;
  try {
    const res = await axios.get(`http://localhost:5090/api/jobs/${route.params.id}`);
    job.value = res.data;
  } catch (err) {
    alert('ไม่พบประกาศงานนี้');
    router.push('/');
  } finally {
    loading.value = false;
  }
};

const onFileChange = (e) => {
  resumeFile.value = e.target.files[0] || null;
};

const handleApply = async () => {
  if (!phone.value.trim()) {
    return alert('กรุณาระบุเบอร์โทรศัพท์ติดต่อกลับ');
  }
  if (!resumeFile.value) {
    return alert('กรุณาแนบเอกสารสมัครงาน (Resume / CV / Portfolio) ก่อนส่งใบสมัคร');
  }

  const formData = new FormData();
  formData.append('job_id', job.value.id);
  formData.append('phone', phone.value.trim());
  formData.append('resume', resumeFile.value);
  formData.append('cover_letter', coverLetter.value);

  submitting.value = true;
  try {
    await axios.post('http://localhost:5090/api/applications', formData, {
      headers: {
        Authorization: `Bearer ${auth.token}`,
        'Content-Type': 'multipart/form-data'
      }
    });
    alert('ยื่นใบสมัครและอัปโหลดเอกสารเรียบร้อยแล้ว!');
    router.push('/my-applications');
  } catch (err) {
    alert(err.response?.data?.message || 'เกิดข้อผิดพลาดในการส่งใบสมัคร');
  } finally {
    submitting.value = false;
  }
};

const jobTypeLabel = (type) => {
  if (type === 'internship') return 'นักศึกษาฝึกงาน (Internship)';
  if (type === 'part-time') return 'งานพาร์ทไทม์ (Part-time)';
  return 'งานประจำ (Full-time)';
};

onMounted(fetchJob);
</script>

<template>
  <div class="container py-5">
    <button @click="router.push('/')" class="btn btn-outline-secondary btn-sm mb-4">
      <i class="bi bi-arrow-left me-1"></i>กลับหน้ารวมประกาศงาน
    </button>

    <div v-if="loading" class="text-center py-5 text-muted">กำลังโหลดรายละเอียดงาน...</div>

    <div v-else-if="job" class="row g-4">
      <div class="col-lg-8">
        <div class="card shadow-sm border-0 p-4">
          <div class="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-3">
            <div>
              <span class="badge me-2" :class="job.job_type === 'internship' ? 'bg-success' : 'bg-info text-dark'">
                {{ jobTypeLabel(job.job_type) }}
              </span>
              <span class="badge" :class="job.status === 'open' ? 'bg-primary' : 'bg-secondary'">
                {{ job.status === 'open' ? 'เปิดรับสมัคร' : 'ปิดรับสมัครแล้ว' }}
              </span>
            </div>
            <small class="text-muted">ประกาศโดย: {{ job.creator_name }}</small>
          </div>

          <h2 class="fw-bold mb-2">{{ job.title }}</h2>
          <h5 class="text-primary mb-4"><i class="bi bi-building me-2"></i>{{ job.company_name }}</h5>

          <div class="row g-3 bg-light rounded p-3 mb-4">
            <div class="col-sm-6">
              <div class="small text-muted">สถานที่ปฏิบัติงาน</div>
              <div class="fw-semibold"><i class="bi bi-geo-alt-fill text-danger me-1"></i>{{ job.location }}</div>
            </div>
            <div class="col-sm-6">
              <div class="small text-muted">เงินเดือน / เบี้ยเลี้ยง</div>
              <div class="fw-semibold"><i class="bi bi-cash-stack text-success me-1"></i>{{ job.salary_or_allowance || 'ตามตกลง' }}</div>
            </div>
          </div>

          <h5 class="fw-bold border-bottom pb-2 mb-3">รายละเอียดงานและหน้าที่ความรับผิดชอบ</h5>
          <p class="mb-4" style="white-space: pre-line;">{{ job.description }}</p>

          <h5 class="fw-bold border-bottom pb-2 mb-3">คุณสมบัติผู้สมัคร (Requirements)</h5>
          <p class="mb-0" style="white-space: pre-line;">{{ job.requirements || 'ไม่ระบุคุณสมบัติเพิ่มเติม' }}</p>
        </div>
      </div>

      <div class="col-lg-4">
        <div class="card shadow-sm border-0 p-4">
          <h5 class="fw-bold mb-3"><i class="bi bi-file-earmark-arrow-up-fill text-primary me-2"></i>สมัครตำแหน่งงานนี้</h5>

          <div v-if="job.status !== 'open'" class="alert alert-secondary mb-0">
            ตำแหน่งงานนี้ปิดรับสมัครแล้ว
          </div>

          <div v-else-if="!auth.token" class="text-center py-3">
            <p class="text-muted small mb-3">กรุณาเข้าสู่ระบบในฐานะผู้สมัครงาน (Customer) เพื่ออัปโหลด Resume และส่งใบสมัคร</p>
            <router-link to="/login" class="btn btn-primary w-100">เข้าสู่ระบบเพื่อสมัครงาน</router-link>
          </div>

          <div v-else-if="auth.user?.role !== 'customer'" class="alert alert-info small mb-0">
            คุณกำลังเข้าสู่ระบบด้วยสิทธิ์ <strong>{{ auth.user?.role }}</strong> (เฉพาะบัญชี customer เท่านั้นที่สามารถยื่นใบสมัครงานได้)
          </div>

          <form v-else @submit.prevent="handleApply">
            <div class="mb-3">
              <label class="form-label fw-semibold">เบอร์โทรศัพท์ติดต่อกลับ *</label>
              <input
                v-model="phone"
                type="tel"
                class="form-control"
                placeholder="เช่น 089-123-4567"
                required
              />
            </div>

            <div class="mb-3">
              <label class="form-label fw-semibold">แนบเอกสารสมัครงาน (Resume / CV / Portfolio) *</label>
              <input
                type="file"
                class="form-control"
                accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                @change="onFileChange"
                required
              />
              <div class="form-text text-dark mt-2 bg-light p-2 rounded border">
                <strong>เอกสารที่แนะนำให้แนบ (เลือก 1 ไฟล์):</strong>
                <ul class="mb-1 ps-3 small">
                  <li><strong>สมัครงานประจำ:</strong> เรซูเม่ (Resume / CV) หรือแฟ้มสะสมผลงาน</li>
                  <li><strong>สมัครฝึกงาน:</strong> เรซูเม่, ใบแสดงผลการเรียน (Transcript) หรือหนังสือขอความอนุเคราะห์ฝึกงาน</li>
                </ul>
                <span class="text-muted small">รองรับไฟล์ .pdf, .doc, .docx, .jpg, .png (ขนาดไม่เกิน 10MB)</span>
              </div>
            </div>

            <div class="mb-3">
              <label class="form-label fw-semibold">แนะนำตัวเพิ่มเติม / ช่วงเวลาฝึกงาน</label>
              <textarea
                v-model="coverLetter"
                rows="3"
                class="form-control"
                placeholder="ระบุทักษะที่ถนัด หรือช่วงวันที่สะดวกเริ่มงาน/ฝึกงาน..."
              ></textarea>
            </div>

            <button type="submit" class="btn btn-primary w-100 fw-bold" :disabled="submitting">
              {{ submitting ? 'กำลังอัปโหลดและส่งใบสมัคร...' : 'ยืนยันการสมัครงาน' }}
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>