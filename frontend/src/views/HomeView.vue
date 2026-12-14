<script setup>
import { ref, onMounted, computed } from 'vue';
import axios from 'axios';

const allJobs = ref([]);
const search = ref('');
const selectedType = ref('');
const selectedLocation = ref('');
const showSavedOnly = ref(false);
const savedJobIds = ref([]);
const loading = ref(true);

const loadSavedJobs = () => {
  try {
    const raw = JSON.parse(localStorage.getItem('jobhub_saved_jobs') || '[]');
    savedJobIds.value = Array.isArray(raw) ? raw.map(Number) : [];
  } catch {
    savedJobIds.value = [];
  }
};

const toggleSaveJob = (jobId) => {
  const id = Number(jobId);
  if (savedJobIds.value.includes(id)) {
    savedJobIds.value = savedJobIds.value.filter(item => item !== id);
  } else {
    savedJobIds.value = [...savedJobIds.value, id];
  }
  localStorage.setItem('jobhub_saved_jobs', JSON.stringify(savedJobIds.value));
};

const isJobSaved = (jobId) => savedJobIds.value.includes(Number(jobId));

const fetchJobs = async () => {
  loading.value = true;
  try {
    const res = await axios.get('http://localhost:5090/api/jobs');
    allJobs.value = res.data;
  } catch (err) {
    console.error(err);
  } finally {
    loading.value = false;
  }
};

const filteredJobs = computed(() => {
  return allJobs.value.filter((job) => {
    const keyword = search.value.trim().toLowerCase();
    const matchKeyword =
      !keyword ||
      job.title?.toLowerCase().includes(keyword) ||
      job.company_name?.toLowerCase().includes(keyword) ||
      job.location?.toLowerCase().includes(keyword) ||
      job.description?.toLowerCase().includes(keyword);

    const matchType = !selectedType.value || job.job_type === selectedType.value;

    const matchLocation =
      !selectedLocation.value ||
      job.location?.toLowerCase().includes(selectedLocation.value.toLowerCase());

    const matchSaved = !showSavedOnly.value || savedJobIds.value.includes(Number(job.id));

    return matchKeyword && matchType && matchLocation && matchSaved;
  });
});

const selectCategory = (type) => {
  showSavedOnly.value = false;
  selectedType.value = type;
};

const toggleSavedFilter = () => {
  showSavedOnly.value = !showSavedOnly.value;
  if (showSavedOnly.value) {
    selectedType.value = '';
  }
};

const resetFilters = () => {
  search.value = '';
  selectedType.value = '';
  selectedLocation.value = '';
  showSavedOnly.value = false;
};

const jobCounts = computed(() => {
  return {
    all: allJobs.value.length,
    fullTime: allJobs.value.filter(j => j.job_type === 'full-time').length,
    internship: allJobs.value.filter(j => j.job_type === 'internship').length,
    partTime: allJobs.value.filter(j => j.job_type === 'part-time').length
  };
});

const getCardTheme = (type) => {
  if (type === 'internship') {
    return {
      topBar: 'linear-gradient(90deg, #10b981, #34d399)',
      iconBg: 'linear-gradient(135deg, #059669, #10b981)',
      icon: 'bi-mortarboard-fill',
      badgeText: 'นักศึกษาฝึกงาน',
      badgeClass: 'bg-success-subtle text-success border border-success-subtle'
    };
  }
  if (type === 'part-time') {
    return {
      topBar: 'linear-gradient(90deg, #f59e0b, #fbbf24)',
      iconBg: 'linear-gradient(135deg, #d97706, #f59e0b)',
      icon: 'bi-clock-history',
      badgeText: 'พาร์ทไทม์',
      badgeClass: 'bg-warning-subtle text-dark border border-warning-subtle'
    };
  }
  return {
    topBar: 'linear-gradient(90deg, #2563eb, #60a5fa)',
    iconBg: 'linear-gradient(135deg, #1d4ed8, #3b82f6)',
    icon: 'bi-building-fill',
    badgeText: 'งานประจำ',
    badgeClass: 'bg-primary-subtle text-primary border border-primary-subtle'
  };
};

const extractTags = (job) => {
  const text = `${job.title} ${job.requirements || ''} ${job.description || ''}`.toLowerCase();
  const keywords = ['Vue', 'Node.js', 'MySQL', 'Express', 'RESTful API', 'Web Developer', 'Full-Stack', 'Backend', 'Frontend', 'Docker', 'JavaScript'];
  const matched = keywords.filter(k => text.includes(k.toLowerCase()));
  return matched.length > 0 ? matched.slice(0, 3) : ['ยินดีรับนักศึกษาจบใหม่', 'สกลนคร'];
};

const formatTimeAgo = (dateStr) => {
  if (!dateStr) return 'ลงประกาศเมื่อเร็วๆ นี้';
  const created = new Date(dateStr);
  if (isNaN(created.getTime())) return 'ลงประกาศเมื่อเร็วๆ นี้';
  const diffMs = Date.now() - created.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 60) return `ลงประกาศเมื่อ ${Math.max(1, diffMins)} นาทีที่แล้ว`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `ลงประกาศเมื่อ ${diffHours} ชั่วโมงที่แล้ว`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays <= 30) return `ลงประกาศเมื่อ ${diffDays} วันที่แล้ว`;
  return `ลงประกาศเมื่อ ${created.toLocaleDateString('th-TH')}`;
};

const getUrgencyBadge = (job) => {
  const text = `${job.title} ${job.description || ''}`.toLowerCase();
  if (text.includes('ด่วน') || job.job_type === 'internship') {
    return {
      text: 'รับด่วน',
      icon: 'bi-fire',
      style: 'background: linear-gradient(135deg, #ef4444, #dc2626); color: #ffffff;'
    };
  }
  if (job.created_at) {
    const diffDays = (Date.now() - new Date(job.created_at).getTime()) / (1000 * 60 * 60 * 24);
    if (diffDays <= 7) {
      return {
        text: 'มาใหม่',
        icon: 'bi-lightning-fill',
        style: 'background: linear-gradient(135deg, #f59e0b, #d97706); color: #ffffff;'
      };
    }
  }
  return {
    text: 'เปิดรับ',
    icon: 'bi-check-circle-fill',
    style: 'background: #ecfdf5; color: #059669; border: 1px solid #a7f3d0;'
  };
};

const uniqueCompaniesCount = computed(() => {
  return new Set(allJobs.value.map(j => j.company_name)).size;
});

onMounted(() => {
  loadSavedJobs();
  fetchJobs();
});
</script>

<template>
  <div>
    <!-- Cohesive Hero Section -->
    <section class="pt-5 pb-5 border-bottom" style="background: linear-gradient(135deg, #e0e7ff 0%, #dbeafe 45%, #bfdbfe 100%); border-bottom-color: #93c5fd !important;">
      <div class="container py-2">
        <div class="row align-items-center g-4">
          <div class="col-lg-8">
            <span class="badge rounded-pill px-3 py-2 mb-3 fw-medium" style="background: rgba(255, 255, 255, 0.85); color: #1e40af; border: 1px solid #93c5fd;">
              <i class="bi bi-geo-alt-fill text-danger me-1"></i>ศูนย์รวมงานและที่ฝึกงาน สกลนคร & ทั่วประเทศ
            </span>
            <h1 class="display-5 fw-bold mb-3 lh-sm" style="color: #0f172a; letter-spacing: -0.5px;">
              ค้นหางานที่ใช่ และที่ฝึกงานที่ชอบ<br />
              <span style="color: #2563eb;">เริ่มต้นอนาคตสายอาชีพของคุณที่นี่</span>
            </h1>
            <p class="mb-0 fs-6" style="color: #334155; max-width: 640px; line-height: 1.7;">
              เชื่อมต่อนักศึกษา บัณฑิตจบใหม่ และคนหางาน เข้ากับบริษัทชั้นนำในจังหวัดสกลนครและทั่วประเทศ พร้อมระบบยื่น Resume ออนไลน์และติดตามสถานะได้ทันที
            </p>
          </div>

          <div class="col-lg-4">
            <div class="bg-white rounded-4 p-4 shadow-sm border" style="border-color: #bfdbfe !important;">
              <div class="d-flex align-items-center mb-3">
                <div class="rounded-3 p-2 me-3 d-flex align-items-center justify-content-center" style="background: #fef3c7; color: #d97706; width: 44px; height: 44px;">
                  <i class="bi bi-lightning-charge-fill fs-4"></i>
                </div>
                <div>
                  <div class="fw-bold text-dark">สมัครง่ายใน 1 นาที</div>
                  <div class="small text-muted">อัปโหลด PDF Resume และเช็กสถานะได้ตลอด</div>
                </div>
              </div>
              <div class="row g-2 text-center pt-3 border-top">
                <div class="col-6 border-end">
                  <div class="fs-3 fw-bold text-primary">{{ allJobs.length }}</div>
                  <div class="small text-muted">ตำแหน่งเปิดรับ</div>
                </div>
                <div class="col-6">
                  <div class="fs-3 fw-bold text-dark">{{ uniqueCompaniesCount }}</div>
                  <div class="small text-muted">องค์กร/บริษัท</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Floating Search & Filter Box -->
    <div class="container" style="margin-top: -28px;">
      <div class="card border shadow-sm rounded-4 p-3 p-md-4 bg-white" style="border-color: #e2e8f0 !important;">
        <div class="row g-2 align-items-center">
          <div class="col-md-6">
            <div class="input-group input-group-lg">
              <span class="input-group-text bg-light border-end-0 text-muted">
                <i class="bi bi-search"></i>
              </span>
              <input
                v-model="search"
                type="text"
                class="form-control bg-light border-start-0 fs-6"
                placeholder="พิมพ์คำค้นหาตำแหน่งงาน, ชื่อบริษัท หรือจังหวัด..."
              />
            </div>
          </div>
          <div class="col-md-4">
            <select v-model="selectedLocation" class="form-select form-select-lg bg-light fs-6">
              <option value="">ทุกพื้นที่ / ทุกจังหวัด (All Locations)</option>
              <option value="สกลนคร">จังหวัดสกลนคร</option>
              <option value="ขอนแก่น">จังหวัดขอนแก่น</option>
              <option value="กรุงเทพ">กรุงเทพมหานคร</option>
              <option value="Work from Home">ทำงานที่บ้าน (Work from Home)</option>
            </select>
          </div>
          <div class="col-md-2 d-grid">
            <button type="button" @click="resetFilters" class="btn btn-outline-secondary btn-lg fw-medium fs-6">
              <i class="bi bi-arrow-counterclockwise me-1"></i>ล้างตัวกรอง
            </button>
          </div>
        </div>

        <!-- Modern Category Filter Bar -->
        <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mt-3 pt-3 border-top">
          <div class="d-flex flex-wrap align-items-center gap-2 p-1 rounded-4" style="background: #f1f5f9; border: 1px solid #e2e8f0;">
            <button
              type="button"
              @click="selectCategory('')"
              class="btn btn-sm rounded-3 px-3 py-2 fw-medium d-inline-flex align-items-center gap-2 cat-tab"
              :class="!showSavedOnly && selectedType === '' ? 'cat-active-blue shadow-sm' : 'text-secondary'"
            >
              <i class="bi bi-grid-fill"></i>
              <span>ทั้งหมด</span>
              <span class="badge rounded-pill" :class="!showSavedOnly && selectedType === '' ? 'bg-white text-primary' : 'bg-secondary-subtle text-dark'">
                {{ jobCounts.all }}
              </span>
            </button>

            <button
              type="button"
              @click="selectCategory('full-time')"
              class="btn btn-sm rounded-3 px-3 py-2 fw-medium d-inline-flex align-items-center gap-2 cat-tab"
              :class="!showSavedOnly && selectedType === 'full-time' ? 'cat-active-blue shadow-sm' : 'text-secondary'"
            >
              <i class="bi bi-briefcase-fill"></i>
              <span>งานประจำ</span>
              <span class="badge rounded-pill" :class="!showSavedOnly && selectedType === 'full-time' ? 'bg-white text-primary' : 'bg-secondary-subtle text-dark'">
                {{ jobCounts.fullTime }}
              </span>
            </button>

            <button
              type="button"
              @click="selectCategory('internship')"
              class="btn btn-sm rounded-3 px-3 py-2 fw-medium d-inline-flex align-items-center gap-2 cat-tab"
              :class="!showSavedOnly && selectedType === 'internship' ? 'cat-active-green shadow-sm' : 'text-secondary'"
            >
              <i class="bi bi-mortarboard-fill"></i>
              <span>นักศึกษาฝึกงาน</span>
              <span class="badge rounded-pill" :class="!showSavedOnly && selectedType === 'internship' ? 'bg-white text-success' : 'bg-secondary-subtle text-dark'">
                {{ jobCounts.internship }}
              </span>
            </button>

            <button
              type="button"
              @click="selectCategory('part-time')"
              class="btn btn-sm rounded-3 px-3 py-2 fw-medium d-inline-flex align-items-center gap-2 cat-tab"
              :class="!showSavedOnly && selectedType === 'part-time' ? 'cat-active-amber shadow-sm' : 'text-secondary'"
            >
              <i class="bi bi-clock-fill"></i>
              <span>พาร์ทไทม์</span>
              <span class="badge rounded-pill" :class="!showSavedOnly && selectedType === 'part-time' ? 'bg-white text-warning-emphasis' : 'bg-secondary-subtle text-dark'">
                {{ jobCounts.partTime }}
              </span>
            </button>

            <button
              type="button"
              @click="toggleSavedFilter"
              class="btn btn-sm rounded-3 px-3 py-2 fw-medium d-inline-flex align-items-center gap-2 cat-tab"
              :class="showSavedOnly ? 'cat-active-rose shadow-sm' : 'text-secondary'"
            >
              <i class="bi" :class="showSavedOnly ? 'bi-bookmark-heart-fill' : 'bi-bookmark-heart'"></i>
              <span>งานที่บันทึกไว้</span>
              <span class="badge rounded-pill" :class="showSavedOnly ? 'bg-white text-danger' : 'bg-danger-subtle text-danger'">
                {{ savedJobIds.length }}
              </span>
            </button>
          </div>

          <div class="small text-muted d-none d-lg-block">
            <i class="bi bi-funnel-fill text-primary me-1"></i>คลิกเลือกหมวดหมู่เพื่อกรองตำแหน่งงานทันที
          </div>
        </div>
      </div>
    </div>

    <!-- Compact 3-Step Bar (ต่อจากแบนเนอร์และกล่องค้นหา) -->
    <div class="container mt-4">
      <div class="bg-white rounded-4 border p-3 shadow-sm" style="border-color: #e2e8f0 !important;">
        <div class="row g-3 align-items-center">
          <div class="col-md-4">
            <div class="d-flex align-items-center gap-3 px-2">
              <div class="rounded-3 d-flex align-items-center justify-content-center text-white flex-shrink-0" style="width: 38px; height: 38px; background: linear-gradient(135deg, #2563eb, #1d4ed8);">
                <i class="bi bi-search"></i>
              </div>
              <div>
                <div class="fw-bold text-dark small">1. ค้นหาตำแหน่งที่ใช่</div>
                <div class="text-muted" style="font-size: 0.78rem;">กรองตามประเภทงานและพื้นที่ที่ต้องการ</div>
              </div>
            </div>
          </div>

          <div class="col-md-4 border-md-start">
            <div class="d-flex align-items-center gap-3 px-2">
              <div class="rounded-3 d-flex align-items-center justify-content-center text-white flex-shrink-0" style="width: 38px; height: 38px; background: linear-gradient(135deg, #10b981, #059669);">
                <i class="bi bi-file-earmark-arrow-up-fill"></i>
              </div>
              <div>
                <div class="fw-bold text-dark small">2. อัปโหลด Resume & กดสมัคร</div>
                <div class="text-muted" style="font-size: 0.78rem;">แนบไฟล์ PDF ยื่นตรงถึงบริษัทใน 1 นาที</div>
              </div>
            </div>
          </div>

          <div class="col-md-4 border-md-start">
            <div class="d-flex align-items-center gap-3 px-2">
              <div class="rounded-3 d-flex align-items-center justify-content-center text-white flex-shrink-0" style="width: 38px; height: 38px; background: linear-gradient(135deg, #f59e0b, #d97706);">
                <i class="bi bi-check2-circle"></i>
              </div>
              <div>
                <div class="fw-bold text-dark small">3. ติดตามสถานะ & รอสัมภาษณ์</div>
                <div class="text-muted" style="font-size: 0.78rem;">เช็กความคืบหน้าใบสมัครได้ตลอดเวลา</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Job Listings Grid -->
    <div class="container py-5">
      <div class="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
        <div class="d-flex align-items-center gap-3">
          <div class="rounded-3 d-flex align-items-center justify-content-center text-white shadow-sm" style="width: 42px; height: 42px; background: #2563eb;">
            <i class="bi" :class="showSavedOnly ? 'bi-bookmark-heart-fill fs-5' : 'bi-stars fs-5'"></i>
          </div>
          <div>
            <h4 class="fw-bold mb-0" style="color: #0f172a;">
              {{ showSavedOnly ? 'รายการงานที่บันทึกไว้' : 'ตำแหน่งงานและที่ฝึกงานล่าสุด' }}
            </h4>
            <p class="text-muted small mb-0">
              {{ showSavedOnly ? 'ตำแหน่งงานที่คุณกดคั่นหนังสือเก็บไว้พิจารณา' : 'คัดสรรตำแหน่งงานคุณภาพ เปิดรับสมัครพร้อมสัมภาษณ์ทันที' }}
            </p>
          </div>
        </div>
        <span class="badge bg-white text-dark border px-3 py-2 rounded-pill shadow-sm fw-medium">
          แสดงผล <span class="text-primary fw-bold">{{ filteredJobs.length }}</span> จาก {{ allJobs.length }} ตำแหน่ง
        </span>
      </div>

      <div v-if="loading" class="text-center py-5 text-muted">
        <div class="spinner-border text-primary mb-2" role="status"></div>
        <div>กำลังโหลดตำแหน่งงาน...</div>
      </div>

      <div v-else class="row g-4">
        <div v-for="job in filteredJobs" :key="job.id" class="col-md-6 col-lg-4">
          <div class="card job-card h-100 d-flex flex-column bg-white rounded-4 border overflow-hidden" style="border-color: #e2e8f0 !important; transition: all 0.25s ease;">
            <!-- Colored Top Accent Bar -->
            <div style="height: 5px; width: 100%;" :style="{ background: getCardTheme(job.job_type).topBar }"></div>

            <div class="p-4 d-flex flex-column flex-grow-1">
              <!-- Header: Gradient Icon + Badges + Bookmark -->
              <div class="d-flex justify-content-between align-items-start gap-2 mb-3">
                <div class="d-flex align-items-center gap-3">
                  <div class="rounded-3 d-flex align-items-center justify-content-center text-white shadow-sm" style="width: 46px; height: 46px; flex-shrink: 0;" :style="{ background: getCardTheme(job.job_type).iconBg }">
                    <i class="bi fs-5" :class="getCardTheme(job.job_type).icon"></i>
                  </div>
                  <div>
                    <div class="d-flex align-items-center gap-1 mb-1">
                      <span class="badge rounded-pill" :class="getCardTheme(job.job_type).badgeClass">
                        {{ getCardTheme(job.job_type).badgeText }}
                      </span>
                      <span class="badge rounded-pill d-inline-flex align-items-center gap-1" :style="getUrgencyBadge(job).style">
                        <i class="bi" :class="getUrgencyBadge(job).icon" style="font-size: 10px;"></i>
                        {{ getUrgencyBadge(job).text }}
                      </span>
                    </div>
                    <div class="small text-muted fw-medium text-truncate" style="max-width: 165px;">
                      {{ job.company_name }}
                    </div>
                  </div>
                </div>

                <!-- Bookmark Button -->
                <button
                  type="button"
                  @click.stop.prevent="toggleSaveJob(job.id)"
                  class="btn btn-sm rounded-circle d-flex align-items-center justify-content-center bookmark-btn"
                  :class="isJobSaved(job.id) ? 'saved' : ''"
                  :title="isJobSaved(job.id) ? 'ยกเลิกการบันทึกงานนี้' : 'บันทึกงานที่สนใจ'"
                >
                  <i class="bi" :class="isJobSaved(job.id) ? 'bi-bookmark-fill' : 'bi-bookmark'"></i>
                </button>
              </div>

              <!-- Job Title -->
              <h5 class="fw-bold text-dark mb-2 job-title-clamp">
                {{ job.title }}
              </h5>

              <!-- Description -->
              <p class="text-muted small mb-3 job-desc-clamp" style="line-height: 1.6;">
                {{ job.description }}
              </p>

              <!-- Skill Tags -->
              <div class="d-flex flex-wrap gap-1 mb-3 mt-auto">
                <span
                  v-for="(tag, idx) in extractTags(job)"
                  :key="idx"
                  class="badge rounded-2 fw-normal px-2 py-1"
                  style="background: #f1f5f9; color: #475569; font-size: 0.72rem;"
                >
                  #{{ tag }}
                </span>
              </div>

              <!-- Location & Salary Box -->
              <div class="rounded-3 p-3 mb-3 small border" style="background: #f8fafc; border-color: #e2e8f0 !important;">
                <div class="d-flex align-items-center text-dark mb-2">
                  <i class="bi bi-geo-alt-fill text-danger me-2"></i>
                  <span class="text-truncate">{{ job.location }}</span>
                </div>
                <div class="d-flex align-items-center fw-bold mb-2" style="color: #059669;">
                  <i class="bi bi-cash-stack me-2"></i>
                  <span>{{ job.salary_or_allowance || 'ตามตกลง' }}</span>
                </div>
                <div class="d-flex align-items-center text-muted pt-2 border-top" style="font-size: 0.76rem; border-color: #e2e8f0 !important;">
                  <i class="bi bi-clock-history me-2 text-primary"></i>
                  <span>{{ formatTimeAgo(job.created_at) }}</span>
                </div>
              </div>

              <!-- Action Button -->
              <router-link :to="`/jobs/${job.id}`" class="btn btn-apply fw-semibold w-100 rounded-3 py-2 d-flex align-items-center justify-content-center gap-2">
                <span>ดูรายละเอียด & สมัครงาน</span>
                <i class="bi bi-arrow-right"></i>
              </router-link>
            </div>
          </div>
        </div>

        <div v-if="filteredJobs.length === 0" class="col-12 text-center py-5">
          <div class="bg-white rounded-4 p-5 border">
            <i class="bi fs-1 text-muted mb-3 d-block" :class="showSavedOnly ? 'bi-bookmark-heart' : 'bi-search'"></i>
            <h5 class="fw-bold">
              {{ showSavedOnly ? 'ยังไม่มีตำแหน่งงานที่บันทึกไว้' : 'ไม่พบตำแหน่งงานที่ตรงกับเงื่อนไข' }}
            </h5>
            <p class="text-muted small mb-3">
              {{ showSavedOnly ? 'คลิกที่ไอคอนรูปคั่นหนังสือมุมขวาบนของการ์ดงานเพื่อบันทึกตำแหน่งที่สนใจ' : 'ลองเปลี่ยนคำค้นหา ประเภทงาน หรือพื้นที่ที่ต้องการ' }}
            </p>
            <button type="button" @click="resetFilters" class="btn btn-primary rounded-pill px-4">
              แสดงตำแหน่งงานทั้งหมด
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- How It Works Section (3 Steps) -->
    <section class="py-5 bg-white border-top" style="border-color: #e2e8f0 !important;">
      <div class="container py-2">
        <div class="text-center mb-5">
          <span class="badge rounded-pill px-3 py-2 mb-2 fw-medium" style="background: #eff6ff; color: #1d4ed8; border: 1px solid #bfdbfe;">
            <i class="bi bi-stars me-1"></i>เริ่มต้นง่ายๆ ไม่ยุ่งยาก
          </span>
          <h3 class="fw-bold mb-2" style="color: #0f172a;">สมัครงานกับ JobHub ใน 3 ขั้นตอน</h3>
          <p class="text-muted small mb-0">ออกแบบมาเพื่อให้นักศึกษาและคนหางานเชื่อมต่อกับบริษัทชั้นนำได้รวดเร็วที่สุด</p>
        </div>

        <div class="row g-4">
          <div class="col-md-4">
            <div class="h-100 p-4 rounded-4 border bg-light position-relative step-card" style="border-color: #e2e8f0 !important;">
              <div class="d-flex align-items-center justify-content-between mb-3">
                <div class="rounded-3 d-flex align-items-center justify-content-center text-white shadow-sm" style="width: 48px; height: 48px; background: linear-gradient(135deg, #2563eb, #1d4ed8);">
                  <i class="bi bi-search fs-4"></i>
                </div>
                <span class="fw-bold fs-2" style="color: #cbd5e1;">01</span>
              </div>
              <h5 class="fw-bold text-dark mb-2">ค้นหาตำแหน่งที่ใช่</h5>
              <p class="text-muted small mb-0" style="line-height: 1.6;">
                เลือกกรองตามประเภทงาน พื้นที่จังหวัดสกลนคร หรือทั่วประเทศ พร้อมบันทึกตำแหน่งที่สนใจไว้เปรียบเทียบได้
              </p>
            </div>
          </div>

          <div class="col-md-4">
            <div class="h-100 p-4 rounded-4 border bg-light position-relative step-card" style="border-color: #e2e8f0 !important;">
              <div class="d-flex align-items-center justify-content-between mb-3">
                <div class="rounded-3 d-flex align-items-center justify-content-center text-white shadow-sm" style="width: 48px; height: 48px; background: linear-gradient(135deg, #10b981, #059669);">
                  <i class="bi bi-file-earmark-arrow-up-fill fs-4"></i>
                </div>
                <span class="fw-bold fs-2" style="color: #cbd5e1;">02</span>
              </div>
              <h5 class="fw-bold text-dark mb-2">อัปโหลด Resume & กดสมัคร</h5>
              <p class="text-muted small mb-0" style="line-height: 1.6;">
                กรอกข้อมูลแนะนำตัวสั้นๆ และแนบไฟล์ PDF Resume ยื่นสมัครตรงถึงฝ่ายบุคคลของบริษัทได้ทันทีใน 1 นาที
              </p>
            </div>
          </div>

          <div class="col-md-4">
            <div class="h-100 p-4 rounded-4 border bg-light position-relative step-card" style="border-color: #e2e8f0 !important;">
              <div class="d-flex align-items-center justify-content-between mb-3">
                <div class="rounded-3 d-flex align-items-center justify-content-center text-white shadow-sm" style="width: 48px; height: 48px; background: linear-gradient(135deg, #f59e0b, #d97706);">
                  <i class="bi bi-check2-circle fs-4"></i>
                </div>
                <span class="fw-bold fs-2" style="color: #cbd5e1;">03</span>
              </div>
              <h5 class="fw-bold text-dark mb-2">ติดตามสถานะ & รอสัมภาษณ์</h5>
              <p class="text-muted small mb-0" style="line-height: 1.6;">
                ตรวจสอบสถานะใบสมัครแบบเรียลไทม์ผ่านเมนูประวัติการสมัครงาน รู้ผลไว ไม่พลาดทุกโอกาสสำคัญ
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.job-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 16px 32px -10px rgba(37, 99, 235, 0.16);
  border-color: #93c5fd !important;
}
.job-title-clamp {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 48px;
  line-height: 1.4;
}
.job-desc-clamp {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 42px;
}
.btn-apply {
  background: #eff6ff;
  color: #1d4ed8;
  border: 1px solid #bfdbfe;
  transition: all 0.2s ease;
}
.job-card:hover .btn-apply,
.btn-apply:hover {
  background: #2563eb;
  color: #ffffff;
  border-color: #2563eb;
}
.cat-tab {
  border: none;
  transition: all 0.2s ease;
}
.cat-tab:hover {
  color: #0f172a !important;
  background: rgba(255, 255, 255, 0.6);
}
.cat-active-blue {
  background: linear-gradient(135deg, #2563eb, #1d4ed8) !important;
  color: #ffffff !important;
}
.cat-active-green {
  background: linear-gradient(135deg, #10b981, #059669) !important;
  color: #ffffff !important;
}
.cat-active-amber {
  background: linear-gradient(135deg, #f59e0b, #d97706) !important;
  color: #ffffff !important;
}
.cat-active-rose {
  background: linear-gradient(135deg, #e11d48, #be123c) !important;
  color: #ffffff !important;
}
.bookmark-btn {
  width: 36px;
  height: 36px;
  background: #f8fafc;
  color: #64748b;
  border: 1px solid #e2e8f0;
  flex-shrink: 0;
  transition: all 0.2s ease;
}
.bookmark-btn:hover {
  background: #fff1f2;
  color: #e11d48;
  border-color: #fecdd3;
  transform: scale(1.08);
}
.bookmark-btn.saved {
  background: #ffe4e6;
  color: #e11d48;
  border-color: #fda4af;
}
.step-card {
  transition: all 0.25s ease;
}
.step-card:hover {
  background: #ffffff !important;
  transform: translateY(-4px);
  box-shadow: 0 12px 24px -8px rgba(15, 23, 42, 0.08);
  border-color: #bfdbfe !important;
}
</style>