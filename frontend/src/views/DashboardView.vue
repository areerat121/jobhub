<template>
  <div class="d-flex min-vh-100" style="background-color: #e8f0fe; color: #0f172a;">
    <!-- Deep Royal Blue Left Sidebar (Darker Contrast) -->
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
          <button
            @click="activeTab = 'overview'"
            class="btn text-start d-flex align-items-center gap-2 px-3 py-2 rounded-3 border-0"
            :style="activeTab === 'overview' ? 'background-color: #2563eb; color: #ffffff; font-weight: 600; box-shadow: 0 4px 12px rgba(37, 99, 235, 0.35);' : 'color: #dbeafe; background: transparent; font-weight: 500;'"
          >
            <i class="bi bi-grid-fill"></i>
            <span>ภาพรวมระบบ</span>
          </button>

          <button
            @click="activeTab = 'jobs'"
            class="btn text-start d-flex align-items-center justify-content-between px-3 py-2 rounded-3 border-0"
            :style="activeTab === 'jobs' ? 'background-color: #2563eb; color: #ffffff; font-weight: 600; box-shadow: 0 4px 12px rgba(37, 99, 235, 0.35);' : 'color: #dbeafe; background: transparent; font-weight: 500;'"
          >
            <span class="text-nowrap"><i class="bi bi-briefcase-fill me-2"></i>ประกาศรับสมัครงาน</span>
            <span class="badge rounded-pill" :style="activeTab === 'jobs' ? 'background-color: #ffffff; color: #1d4ed8;' : 'background-color: rgba(255,255,255,0.15); color: #ffffff;'">{{ jobs.length }}</span>
          </button>

          <button
            @click="activeTab = 'applications'"
            class="btn text-start d-flex align-items-center justify-content-between px-3 py-2 rounded-3 border-0"
            :style="activeTab === 'applications' ? 'background-color: #2563eb; color: #ffffff; font-weight: 600; box-shadow: 0 4px 12px rgba(37, 99, 235, 0.35);' : 'color: #dbeafe; background: transparent; font-weight: 500;'"
          >
            <span><i class="bi bi-file-earmark-text-fill me-2"></i>ใบสมัครงาน</span>
            <span class="badge rounded-pill" :style="activeTab === 'applications' ? 'background-color: #ffffff; color: #1d4ed8;' : 'background-color: rgba(255,255,255,0.15); color: #ffffff;'">{{ applications.length }}</span>
          </button>

          <div class="fw-semibold px-2 mb-2 mt-4" style="font-size: 0.72rem; color: #93c5fd; letter-spacing: 0.05em;">ผู้ดูแลระบบ</div>
          <router-link
            to="/users"
            class="btn text-start d-flex align-items-center justify-content-between px-3 py-2 rounded-3 text-decoration-none"
            style="color: #dbeafe; font-weight: 500;"
          >
            <span><i class="bi bi-people-fill me-2"></i>จัดการผู้ใช้งาน</span>
            <i class="bi bi-chevron-right small opacity-75"></i>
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

      <!-- User & Logout Footer -->
      <div class="pt-3" style="border-top: 1px solid rgba(255, 255, 255, 0.15);">
        <div class="d-flex align-items-center justify-content-between px-2 py-2 rounded-3" style="background-color: rgba(255, 255, 255, 0.1); border: 1px solid rgba(255, 255, 255, 0.15);">
          <div class="d-flex align-items-center gap-2">
            <div class="rounded-circle d-flex align-items-center justify-content-center text-white" style="width: 32px; height: 32px; background-color: #3b82f6;">
              <i class="bi bi-person-fill"></i>
            </div>
            <div>
              <div class="fw-semibold text-white" style="font-size: 0.82rem;">ผู้ดูแลระบบ</div>
              <div style="font-size: 0.7rem; color: #93c5fd; font-weight: 500;">SuperAdmin</div>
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
              {{ activeTab === 'overview' ? 'ภาพรวมระบบ' : activeTab === 'jobs' ? 'ประกาศรับสมัครงาน' : 'ใบสมัครงานทั้งหมด' }}
            </h4>
            <p class="small mb-0" style="color: #475569;">
              {{ activeTab === 'overview' ? 'สรุปข้อมูลตำแหน่งงานและความคืบหน้าการพิจารณาใบสมัคร' : activeTab === 'jobs' ? 'จัดการรายละเอียดตำแหน่งงานและสถานะการเปิดรับสมัคร' : 'ตรวจสอบเอกสารและอัปเดตผลการคัดเลือกผู้สมัคร' }}
            </p>
          </div>

          <div class="d-flex align-items-center gap-2">
            <!-- Mobile Navigation -->
            <div class="btn-group d-lg-none">
              <button @click="activeTab = 'overview'" class="btn btn-sm" :style="activeTab === 'overview' ? 'background-color: #1d4ed8; color: #fff;' : 'background-color: #fff; color: #1e3a8a; border: 1px solid #bfdbfe;'">ภาพรวม</button>
              <button @click="activeTab = 'jobs'" class="btn btn-sm" :style="activeTab === 'jobs' ? 'background-color: #1d4ed8; color: #fff;' : 'background-color: #fff; color: #1e3a8a; border: 1px solid #bfdbfe;'">งาน</button>
              <button @click="activeTab = 'applications'" class="btn btn-sm" :style="activeTab === 'applications' ? 'background-color: #1d4ed8; color: #fff;' : 'background-color: #fff; color: #1e3a8a; border: 1px solid #bfdbfe;'">ใบสมัคร</button>
            </div>

            <button v-if="activeTab !== 'applications'" @click="openCreateModal" class="btn text-white fw-semibold rounded-3 px-3 py-2 shadow-sm" style="background-color: #1d4ed8; font-size: 0.9rem;">
              <i class="bi bi-plus-lg me-1"></i> ลงประกาศงานใหม่
            </button>
          </div>
        </div>

        <!-- 4 KPI Cards with Blue Borders -->
        <div class="row g-3 mb-4">
          <div v-if="activeTab !== 'applications'" class="col-6 col-xl-3">
            <div class="bg-white p-4 rounded-4 border shadow-sm h-100" style="border-color: #bfdbfe !important;">
              <div class="d-flex align-items-center justify-content-between mb-2">
                <span class="small fw-semibold" style="color: #475569;">งานที่เปิดรับสมัคร</span>
                <span class="rounded-3 d-flex align-items-center justify-content-center" style="width: 34px; height: 34px; background-color: #dbeafe; color: #1d4ed8;">
                  <i class="bi bi-briefcase-fill"></i>
                </span>
              </div>
              <div class="fs-3 fw-bold" style="color: #1e3a8a;">{{ jobs.filter(j => j.status === 'open').length }} <span class="fs-6 fw-normal text-muted">/ {{ jobs.length }}</span></div>
            </div>
          </div>

          <div class="col-6 col-xl-3">
            <div class="bg-white p-4 rounded-4 border shadow-sm h-100" style="border-color: #bfdbfe !important;">
              <div class="d-flex align-items-center justify-content-between mb-2">
                <span class="small fw-semibold" style="color: #475569;">ใบสมัครทั้งหมด</span>
                <span class="rounded-3 d-flex align-items-center justify-content-center" style="width: 34px; height: 34px; background-color: #dcfce7; color: #15803d;">
                  <i class="bi bi-file-earmark-check-fill"></i>
                </span>
              </div>
              <div class="fs-3 fw-bold" style="color: #1e3a8a;">{{ applications.length }} <span class="fs-6 fw-normal text-muted">รายการ</span></div>
            </div>
          </div>

          <div class="col-6 col-xl-3">
            <div class="bg-white p-4 rounded-4 border shadow-sm h-100" style="border-color: #bfdbfe !important;">
              <div class="d-flex align-items-center justify-content-between mb-2">
                <span class="small fw-semibold" style="color: #475569;">รอการตรวจสอบ</span>
                <span class="rounded-3 d-flex align-items-center justify-content-center" style="width: 34px; height: 34px; background-color: #fef3c7; color: #b45309;">
                  <i class="bi bi-clock-fill"></i>
                </span>
              </div>
              <div class="fs-3 fw-bold" style="color: #1e3a8a;">{{ pendingCount }} <span class="fs-6 fw-normal text-muted">รายการ</span></div>
            </div>
          </div>

          <div v-if="activeTab !== 'applications'" class="col-6 col-xl-3">
            <div class="bg-white p-4 rounded-4 border shadow-sm h-100" style="border-color: #bfdbfe !important;">
              <div class="d-flex align-items-center justify-content-between mb-2">
                <span class="small fw-semibold" style="color: #475569;">องค์กรที่ร่วมประกาศ</span>
                <span class="rounded-3 d-flex align-items-center justify-content-center" style="width: 34px; height: 34px; background-color: #e0e7ff; color: #3730a3;">
                  <i class="bi bi-building-fill"></i>
                </span>
              </div>
              <div class="fs-3 fw-bold" style="color: #1e3a8a;">{{ new Set(jobs.map(j => j.company_name)).size }} <span class="fs-6 fw-normal text-muted">แห่ง</span></div>
            </div>
          </div>
        </div>

        <!-- ================= TAB 1: OVERVIEW ================= -->
        <div v-if="activeTab === 'overview'">
          <div class="row g-3 mb-4">
            <!-- Job Types Breakdown -->
            <div class="col-lg-6">
              <div class="bg-white p-4 rounded-4 border shadow-sm h-100" style="border-color: #bfdbfe !important;">
                <div class="d-flex justify-content-between align-items-center mb-4">
                  <span class="fw-bold" style="color: #1e3a8a;">สัดส่วนตำแหน่งงานตามประเภท</span>
                  <button @click="activeTab = 'jobs'" class="btn btn-link btn-sm text-decoration-none fw-medium p-0" style="color: #2563eb;">ดูทั้งหมด</button>
                </div>

                <div class="mb-3">
                  <div class="d-flex justify-content-between small mb-1">
                    <span class="text-secondary fw-medium">งานประจำ</span>
                    <span class="fw-bold" style="color: #1e3a8a;">{{ fullTimeCount }} ตำแหน่ง</span>
                  </div>
                  <div class="progress rounded-pill" style="height: 8px; background-color: #eff6ff;">
                    <div class="progress-bar rounded-pill" style="background-color: #1d4ed8;" :style="{ width: (jobs.length ? (fullTimeCount * 100 / jobs.length) : 0) + '%' }"></div>
                  </div>
                </div>

                <div class="mb-3">
                  <div class="d-flex justify-content-between small mb-1">
                    <span class="text-secondary fw-medium">นักศึกษาฝึกงาน</span>
                    <span class="fw-bold" style="color: #15803d;">{{ internCount }} ตำแหน่ง</span>
                  </div>
                  <div class="progress rounded-pill" style="height: 8px; background-color: #f0fdf4;">
                    <div class="progress-bar rounded-pill" style="background-color: #16a34a;" :style="{ width: (jobs.length ? (internCount * 100 / jobs.length) : 0) + '%' }"></div>
                  </div>
                </div>

                <div>
                  <div class="d-flex justify-content-between small mb-1">
                    <span class="text-secondary fw-medium">พาร์ทไทม์</span>
                    <span class="fw-bold" style="color: #b45309;">{{ partTimeCount }} ตำแหน่ง</span>
                  </div>
                  <div class="progress rounded-pill" style="height: 8px; background-color: #fffbeb;">
                    <div class="progress-bar rounded-pill" style="background-color: #d97706;" :style="{ width: (jobs.length ? (partTimeCount * 100 / jobs.length) : 0) + '%' }"></div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Application Status Summary -->
            <div class="col-lg-6">
              <div class="bg-white p-4 rounded-4 border shadow-sm h-100 d-flex flex-column justify-content-between" style="border-color: #bfdbfe !important;">
                <div class="d-flex justify-content-between align-items-center mb-3">
                  <span class="fw-bold" style="color: #1e3a8a;">สถานะการพิจารณาผู้สมัคร</span>
                  <button @click="activeTab = 'applications'" class="btn btn-link btn-sm text-decoration-none fw-medium p-0" style="color: #2563eb;">จัดการทั้งหมด</button>
                </div>

                <div class="row g-3 my-auto">
                  <div class="col-4">
                    <div class="p-3 rounded-3 border text-center" style="background-color: #f8fafc; border-color: #dbeafe !important;">
                      <div class="fs-4 fw-bold" style="color: #1e3a8a;">{{ pendingCount }}</div>
                      <div class="small text-secondary mt-1"><span class="d-inline-block rounded-circle me-1" style="width: 7px; height: 7px; background-color: #d97706;"></span>รอตรวจสอบ</div>
                    </div>
                  </div>
                  <div class="col-4">
                    <div class="p-3 rounded-3 border text-center" style="background-color: #f8fafc; border-color: #dbeafe !important;">
                      <div class="fs-4 fw-bold" style="color: #15803d;">{{ acceptedCount }}</div>
                      <div class="small text-secondary mt-1"><span class="d-inline-block rounded-circle me-1" style="width: 7px; height: 7px; background-color: #16a34a;"></span>ผ่านคัดเลือก</div>
                    </div>
                  </div>
                  <div class="col-4">
                    <div class="p-3 rounded-3 border text-center" style="background-color: #f8fafc; border-color: #dbeafe !important;">
                      <div class="fs-4 fw-bold" style="color: #b91c1c;">{{ rejectedCount }}</div>
                      <div class="small text-secondary mt-1"><span class="d-inline-block rounded-circle me-1" style="width: 7px; height: 7px; background-color: #dc2626;"></span>ไม่ผ่านคัดเลือก</div>
                    </div>
                  </div>
                </div>

                <div class="mt-3 pt-3 border-top d-flex justify-content-between align-items-center small" style="border-color: #e2e8f0 !important;">
                  <span class="text-secondary">อัตราการผ่านคัดเลือก</span>
                  <span class="fw-bold" style="color: #1d4ed8;">{{ applications.length ? Math.round(acceptedCount * 100 / applications.length) : 0 }}%</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Recent Applications Table -->
          <div class="bg-white rounded-4 border shadow-sm overflow-hidden" style="border-color: #bfdbfe !important;">
            <div class="px-4 py-3 border-bottom d-flex justify-content-between align-items-center" style="border-color: #e2e8f0 !important;">
              <span class="fw-bold" style="color: #1e3a8a;">ใบสมัครงานล่าสุด</span>
              <button @click="activeTab = 'applications'" class="btn btn-sm rounded-3 px-3 fw-semibold" style="background-color: #dbeafe; color: #1d4ed8;">ดูทั้งหมด ({{ applications.length }})</button>
            </div>
            <div class="table-responsive">
              <table class="table align-middle mb-0">
                <thead style="background-color: #f1f5f9; color: #475569; font-size: 0.82rem;">
                  <tr>
                    <th class="ps-4 py-3 fw-semibold border-0">ผู้สมัคร</th>
                    <th class="py-3 fw-semibold border-0">ตำแหน่งงาน</th>
                    <th class="py-3 fw-semibold border-0">เอกสาร</th>
                    <th class="pe-4 py-3 fw-semibold border-0 text-end">สถานะ</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="app in applications.slice(0, 5)" :key="app.id" style="border-color: #f1f5f9;">
                    <td class="ps-4 py-3">
                      <div class="fw-semibold text-dark">{{ app.applicant_name || app.full_name || 'ผู้สมัคร #' + app.user_id }}</div>
                      <div class="text-muted small">{{ app.applicant_email || app.email }}</div>
                    </td>
                    <td class="py-3">
                      <div class="fw-medium text-dark">{{ app.job_title }}</div>
                      <div class="text-muted small">{{ app.company_name }}</div>
                    </td>
                    <td class="py-3">
                      <a v-if="app.resume_url" :href="app.resume_url" target="_blank" class="btn btn-sm rounded-3 px-3 fw-medium" style="background-color: #eff6ff; color: #1d4ed8; border: 1px solid #bfdbfe;">
                        <i class="bi bi-file-earmark-pdf text-danger me-1"></i> ดูเอกสาร
                      </a>
                      <span v-else class="text-muted small">-</span>
                    </td>
                    <td class="pe-4 py-3 text-end">
                      <select
                        :value="normalizeStatus(app.status)"
                        @change="updateAppStatus(app.id, $event.target.value)"
                        class="form-select form-select-sm d-inline-block w-auto rounded-3 fw-semibold border"
                        :style="softStatusStyle(app.status)"
                      >
                        <option value="pending" style="background: #fff; color: #0f172a;">รอตรวจสอบ</option>
                        <option value="interview" style="background: #fff; color: #0f172a;">นัดสัมภาษณ์</option>
                        <option value="accepted" style="background: #fff; color: #0f172a;">ผ่านการคัดเลือก</option>
                        <option value="rejected" style="background: #fff; color: #0f172a;">ไม่ผ่านการคัดเลือก</option>
                      </select>
                    </td>
                  </tr>
                  <tr v-if="applications.length === 0">
                    <td colspan="4" class="text-center py-5 text-muted">ยังไม่มีใบสมัครงานในระบบ</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- ================= TAB 2: JOBS ================= -->
        <div v-if="activeTab === 'jobs'">
          <div class="bg-white p-3 p-md-4 rounded-4 border shadow-sm mb-3" style="border-color: #bfdbfe !important;">
            <!-- แถวที่ 1: ช่องค้นหา + กล่องสวิตช์เลือกสถานะ เปิด/ปิดรับสมัคร -->
            <div class="row g-3 align-items-center">
              <div class="col-lg-6">
                <div class="input-group">
                  <span class="input-group-text bg-light border-end-0 text-primary"><i class="bi bi-search"></i></span>
                  <input v-model="searchQuery" type="text" class="form-control bg-light border-start-0" placeholder="ค้นหาตำแหน่งงาน, ชื่อบริษัท หรือจังหวัด...">
                </div>
              </div>

              <div class="col-lg-6 d-flex flex-wrap align-items-center justify-content-lg-end gap-2">
                <span class="small fw-semibold text-muted">สถานะ:</span>
                <div class="p-1 rounded-3 d-inline-flex gap-1" style="background-color: #f1f5f9; border: 1px solid #e2e8f0;">
                  <button
                    @click="filterStatus = 'all'"
                    class="btn btn-sm rounded-2 px-3 py-1 border-0"
                    :style="filterStatus === 'all' ? 'background-color: #ffffff; color: #1e3a8a; font-weight: 600; box-shadow: 0 1px 3px rgba(0,0,0,0.08);' : 'background: transparent; color: #64748b;'"
                  >
                    ทั้งหมด ({{ jobs.length }})
                  </button>
                  <button
                    @click="filterStatus = 'open'"
                    class="btn btn-sm rounded-2 px-3 py-1 border-0 d-flex align-items-center gap-1"
                    :style="filterStatus === 'open' ? 'background-color: #16a34a; color: #ffffff; font-weight: 600; box-shadow: 0 1px 3px rgba(22,163,74,0.25);' : 'background: transparent; color: #15803d;'"
                  >
                    <span class="rounded-circle d-inline-block" style="width: 7px; height: 7px;" :style="filterStatus === 'open' ? 'background-color: #fff;' : 'background-color: #16a34a;'"></span>
                    เปิดรับสมัคร ({{ openJobsCount }})
                  </button>
                  <button
                    @click="filterStatus = 'closed'"
                    class="btn btn-sm rounded-2 px-3 py-1 border-0 d-flex align-items-center gap-1"
                    :style="filterStatus === 'closed' ? 'background-color: #475569; color: #ffffff; font-weight: 600;' : 'background: transparent; color: #64748b;'"
                  >
                    <span class="rounded-circle d-inline-block" style="width: 7px; height: 7px;" :style="filterStatus === 'closed' ? 'background-color: #fff;' : 'background-color: #94a3b8;'"></span>
                    ปิดรับสมัคร ({{ closedJobsCount }})
                  </button>
                </div>
              </div>
            </div>

            <!-- แถวที่ 2: แยกหมวดหมู่ประเภทงานชัดเจน -->
            <div class="mt-3 pt-3 d-flex flex-wrap align-items-center justify-content-between gap-2" style="border-top: 1px solid #f1f5f9;">
              <div class="d-flex flex-wrap align-items-center gap-2">
                <span class="small fw-semibold text-muted me-1">ประเภทงาน:</span>
                <button @click="filterType = 'all'" class="btn btn-sm rounded-pill px-3 fw-medium" :style="filterType === 'all' ? 'background-color: #1d4ed8; color: #fff;' : 'background-color: #eff6ff; color: #1e3a8a;'">
                  ทุกประเภท ({{ jobs.length }})
                </button>
                <button @click="filterType = 'full-time'" class="btn btn-sm rounded-pill px-3 fw-medium" :style="filterType === 'full-time' ? 'background-color: #1d4ed8; color: #fff;' : 'background-color: #eff6ff; color: #1e3a8a;'">
                  งานประจำ ({{ fullTimeCount }})
                </button>
                <button @click="filterType = 'internship'" class="btn btn-sm rounded-pill px-3 fw-medium" :style="filterType === 'internship' ? 'background-color: #16a34a; color: #fff;' : 'background-color: #f0fdf4; color: #15803d;'">
                  นักศึกษาฝึกงาน ({{ internCount }})
                </button>
                <button @click="filterType = 'part-time'" class="btn btn-sm rounded-pill px-3 fw-medium" :style="filterType === 'part-time' ? 'background-color: #d97706; color: #fff;' : 'background-color: #fffbeb; color: #b45309;'">
                  พาร์ทไทม์ ({{ partTimeCount }})
                </button>
              </div>

              <button
                v-if="searchQuery || filterStatus !== 'all' || filterType !== 'all'"
                @click="searchQuery = ''; filterStatus = 'all'; filterType = 'all'"
                class="btn btn-sm btn-link text-decoration-none text-muted p-0"
              >
                <i class="bi bi-x-circle me-1"></i>ล้างตัวกรอง
              </button>
            </div>
          </div>

          <div class="bg-white rounded-4 border shadow-sm overflow-hidden" style="border-color: #bfdbfe !important;">
            <div class="table-responsive">
              <table class="table align-middle mb-0">
                <thead style="background-color: #f1f5f9; color: #475569; font-size: 0.82rem;">
                  <tr>
                    <th class="ps-4 py-3 fw-semibold border-0">รหัส</th>
                    <th class="py-3 fw-semibold border-0">ตำแหน่งงาน / บริษัท</th>
                    <th class="py-3 fw-semibold border-0">ประเภท</th>
                    <th class="py-3 fw-semibold border-0">สถานที่</th>
                    <th class="py-3 fw-semibold border-0">สถานะ</th>
                    <th class="pe-4 py-3 fw-semibold border-0 text-end">จัดการ</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="job in filteredJobs" :key="job.id" style="border-color: #f1f5f9;">
                    <td class="ps-4 text-muted small fw-semibold">#{{ job.id }}</td>
                    <td class="py-3">
                      <div class="fw-semibold text-dark">{{ job.title }}</div>
                      <div class="text-muted small">{{ job.company_name }}</div>
                    </td>
                    <td>
                      <span class="badge rounded-3 fw-semibold px-2 py-1"
                        :style="job.job_type === 'full-time' ? 'background-color: #dbeafe; color: #1d4ed8;' : job.job_type === 'internship' ? 'background-color: #dcfce7; color: #15803d;' : 'background-color: #fef3c7; color: #b45309;'">
                        {{ job.job_type === 'full-time' ? 'งานประจำ' : job.job_type === 'internship' ? 'นักศึกษาฝึกงาน' : 'พาร์ทไทม์' }}
                      </span>
                    </td>
                    <td class="text-secondary small">{{ job.location }}</td>
                    <td>
                      <button @click="toggleStatus(job)" class="btn btn-sm rounded-3 px-3 fw-semibold border"
                        :style="job.status === 'open' ? 'background-color: #dcfce7; color: #15803d; border-color: #86efac !important;' : 'background-color: #f1f5f9; color: #64748b; border-color: #cbd5e1 !important;'">
                        {{ job.status === 'open' ? 'เปิดรับสมัคร' : 'ปิดรับสมัคร' }}
                      </button>
                    </td>
                    <td class="pe-4 text-end">
                      <div class="btn-group btn-group-sm">
                        <router-link :to="'/jobs/' + job.id" class="btn btn-light border text-primary" title="ดูรายละเอียด"><i class="bi bi-eye"></i></router-link>
                        <button @click="openEditModal(job)" class="btn btn-light border text-secondary" title="แก้ไข"><i class="bi bi-pencil"></i></button>
                        <button @click="deleteJob(job.id)" class="btn btn-light border text-danger" title="ลบ"><i class="bi bi-trash"></i></button>
                      </div>
                    </td>
                  </tr>
                  <tr v-if="filteredJobs.length === 0">
                    <td colspan="6" class="text-center py-5 text-muted">ไม่พบตำแหน่งงานที่ค้นหา</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <!-- ================= TAB 3: APPLICATIONS ================= -->
        <div v-if="activeTab === 'applications'">
          <div class="bg-white p-3 rounded-4 border shadow-sm mb-3" style="border-color: #bfdbfe !important;">
            <div class="row g-2 align-items-center">
              <div class="col-md-5">
                <div class="input-group">
                  <span class="input-group-text bg-transparent border-end-0 text-primary"><i class="bi bi-search"></i></span>
                  <input v-model="appSearchQuery" type="text" class="form-control border-start-0" placeholder="ค้นหาชื่อผู้สมัคร, อีเมล หรือตำแหน่งงาน...">
                </div>
              </div>
              <div class="col-md-7 d-flex flex-wrap justify-content-md-end gap-1">
                <button @click="appFilterStatus = 'all'" class="btn btn-sm rounded-3 px-3 fw-medium" :style="appFilterStatus === 'all' ? 'background-color: #1d4ed8; color: #fff;' : 'background-color: #eff6ff; color: #1e3a8a;'">
                  ทั้งหมด ({{ applications.length }})
                </button>
                <button @click="appFilterStatus = 'pending'" class="btn btn-sm rounded-3 px-3 fw-medium" :style="appFilterStatus === 'pending' ? 'background-color: #d97706; color: #fff;' : 'background-color: #fffbeb; color: #b45309;'">
                  รอตรวจสอบ ({{ pendingCount }})
                </button>
                <button @click="appFilterStatus = 'interview'" class="btn btn-sm rounded-3 px-3 fw-medium" :style="appFilterStatus === 'interview' ? 'background-color: #1d4ed8; color: #fff;' : 'background-color: #eff6ff; color: #1d4ed8;'">
                  นัดสัมภาษณ์ ({{ interviewCount }})
                </button>
                <button @click="appFilterStatus = 'accepted'" class="btn btn-sm rounded-3 px-3 fw-medium" :style="appFilterStatus === 'accepted' ? 'background-color: #16a34a; color: #fff;' : 'background-color: #f0fdf4; color: #15803d;'">
                  ผ่านคัดเลือก ({{ acceptedCount }})
                </button>
                <button @click="appFilterStatus = 'rejected'" class="btn btn-sm rounded-3 px-3 fw-medium" :style="appFilterStatus === 'rejected' ? 'background-color: #dc2626; color: #fff;' : 'background-color: #fef2f2; color: #b91c1c;'">
                  ไม่ผ่านคัดเลือก ({{ rejectedCount }})
                </button>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-4 border shadow-sm overflow-hidden" style="border-color: #bfdbfe !important;">
            <div class="table-responsive">
              <table class="table align-middle mb-0">
                <thead style="background-color: #f1f5f9; color: #475569; font-size: 0.82rem;">
                  <tr>
                    <th class="ps-4 py-3 fw-semibold border-0">ผู้สมัคร</th>
                    <th class="py-3 fw-semibold border-0">ตำแหน่งที่สมัคร</th>
                    <th class="py-3 fw-semibold border-0">เอกสารแนบ</th>
                    <th class="pe-4 py-3 fw-semibold border-0 text-end">สถานะการพิจารณา</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="app in filteredApplications" :key="app.id" style="border-color: #f1f5f9;">
                    <td class="ps-4 py-3">
                      <div class="fw-semibold text-dark">{{ app.applicant_name || app.full_name || 'ผู้สมัคร #' + app.user_id }}</div>
                      <div class="text-muted small">{{ app.applicant_email || app.email }}</div>
                    </td>
                    <td class="py-3">
                      <div class="fw-medium text-dark">{{ app.job_title }}</div>
                      <div class="text-muted small">{{ app.company_name }}</div>
                    </td>
                    <td class="py-3">
                      <a v-if="app.resume_url" :href="app.resume_url" target="_blank" class="btn btn-sm rounded-3 px-3 fw-medium" style="background-color: #eff6ff; color: #1d4ed8; border: 1px solid #bfdbfe;">
                        <i class="bi bi-file-earmark-pdf text-danger me-1"></i> ดูเอกสาร
                      </a>
                      <span v-else class="text-muted small">-</span>
                    </td>
                    <td class="pe-4 py-3 text-end">
                      <select
                        :value="normalizeStatus(app.status)"
                        @change="updateAppStatus(app.id, $event.target.value)"
                        class="form-select form-select-sm d-inline-block w-auto rounded-3 fw-semibold border"
                        :style="softStatusStyle(app.status)"
                      >
                        <option value="pending" style="background: #fff; color: #0f172a;">รอตรวจสอบ</option>
                        <option value="interview" style="background: #fff; color: #0f172a;">นัดสัมภาษณ์</option>
                        <option value="accepted" style="background: #fff; color: #0f172a;">ผ่านการคัดเลือก</option>
                        <option value="rejected" style="background: #fff; color: #0f172a;">ไม่ผ่านการคัดเลือก</option>
                      </select>
                    </td>
                  </tr>
                  <tr v-if="filteredApplications.length === 0">
                    <td colspan="4" class="text-center py-5 text-muted">ไม่พบรายการใบสมัครงาน</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- Create / Edit Job Modal -->
    <div v-if="showModal" class="modal d-block" tabindex="-1" style="background: rgba(15, 23, 42, 0.45);">
      <div class="modal-dialog modal-lg modal-dialog-centered">
        <div class="modal-content border-0 rounded-4 shadow">
          <div class="modal-header border-bottom px-4 py-3" style="background-color: #eff6ff;">
            <h5 class="modal-title fw-bold" style="color: #1e3a8a;">{{ isEditing ? 'แก้ไขประกาศรับสมัครงาน' : 'ลงประกาศรับสมัครงานใหม่' }}</h5>
            <button type="button" class="btn-close" @click="showModal = false"></button>
          </div>
          <form @submit.prevent="saveJob">
            <div class="modal-body p-4">
              <div class="row g-3">
                <div class="col-md-6">
                  <label class="form-label fw-medium small text-secondary">ชื่อตำแหน่งงาน</label>
                  <input v-model="jobForm.title" type="text" class="form-control" required>
                </div>
                <div class="col-md-6">
                  <label class="form-label fw-medium small text-secondary">ชื่อบริษัท / องค์กร</label>
                  <input v-model="jobForm.company_name" type="text" class="form-control" required>
                </div>
                <div class="col-md-6">
                  <label class="form-label fw-medium small text-secondary">ประเภทงาน</label>
                  <select v-model="jobForm.job_type" class="form-select" required>
                    <option value="full-time">งานประจำ</option>
                    <option value="internship">นักศึกษาฝึกงาน</option>
                    <option value="part-time">พาร์ทไทม์</option>
                  </select>
                </div>
                <div class="col-md-6">
                  <label class="form-label fw-medium small text-secondary">สถานที่ปฏิบัติงาน</label>
                  <input v-model="jobForm.location" type="text" class="form-control" required>
                </div>
                <div class="col-12">
                  <label class="form-label fw-medium small text-secondary">รายละเอียดงาน</label>
                  <textarea v-model="jobForm.description" class="form-control" rows="3" required></textarea>
                </div>
                <div class="col-12">
                  <label class="form-label fw-medium small text-secondary">คุณสมบัติผู้สมัคร</label>
                  <textarea v-model="jobForm.requirements" class="form-control" rows="3"></textarea>
                </div>
              </div>
            </div>
            <div class="modal-footer border-top px-4 py-3">
              <button type="button" class="btn btn-light border" @click="showModal = false">ยกเลิก</button>
              <button type="submit" class="btn text-white px-4 fw-semibold" style="background-color: #1d4ed8;">บันทึกข้อมูล</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';

const router = useRouter();
const api = axios.create({ baseURL: 'http://localhost:5090/api' });
api.interceptors.request.use(cfg => {
  const token = localStorage.getItem('token') || JSON.parse(localStorage.getItem('auth') || '{}')?.token;
  if (token) cfg.headers.Authorization = 'Bearer ' + token;
  return cfg;
});

const activeTab = ref('overview');
const jobs = ref([]);
const applications = ref([]);

const searchQuery = ref('');
const filterType = ref('all');
const filterStatus = ref('all');

const openJobsCount = computed(() => jobs.value.filter(j => j.status === 'open').length);
const closedJobsCount = computed(() => jobs.value.filter(j => j.status !== 'open').length);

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

const fullTimeCount = computed(() => jobs.value.filter(j => j.job_type === 'full-time').length);
const internCount = computed(() => jobs.value.filter(j => j.job_type === 'internship').length);
const partTimeCount = computed(() => jobs.value.filter(j => j.job_type === 'part-time').length);

const acceptedCount = computed(() => applications.value.filter(a => a.status === 'accepted').length);
const rejectedCount = computed(() => applications.value.filter(a => a.status === 'rejected').length);
const interviewCount = computed(() => applications.value.filter(a => a.status === 'interview').length);
const pendingCount = computed(() => applications.value.filter(a => !['accepted', 'rejected', 'interview'].includes(a.status)).length);

const normalizeStatus = (status) => {
  if (status === 'accepted' || status === 'rejected' || status === 'interview') return status;
  return 'pending';
};

const softStatusStyle = (status) => {
  if (status === 'accepted') return 'background-color: #dcfce7; color: #15803d; border-color: #86efac !important;';
  if (status === 'rejected') return 'background-color: #fee2e2; color: #b91c1c; border-color: #fca5a5 !important;';
  if (status === 'interview') return 'background-color: #dbeafe; color: #1d4ed8; border-color: #93c5fd !important;';
  return 'background-color: #fef3c7; color: #b45309; border-color: #fcd34d !important;';
};

const filteredJobs = computed(() => {
  return jobs.value.filter(j => {
    const matchType = filterType.value === 'all' || j.job_type === filterType.value;
    const matchStatus =
      filterStatus.value === 'all' ||
      (filterStatus.value === 'open' && j.status === 'open') ||
      (filterStatus.value === 'closed' && j.status !== 'open');
    const q = searchQuery.value.toLowerCase().trim();
    const matchText = !q ||
      (j.title || '').toLowerCase().includes(q) ||
      (j.company_name || '').toLowerCase().includes(q) ||
      (j.location || '').toLowerCase().includes(q);
    return matchType && matchStatus && matchText;
  });
});

const filteredApplications = computed(() => {
  return applications.value.filter(a => {
    const norm = normalizeStatus(a.status);
    const matchStatus = appFilterStatus.value === 'all' || norm === appFilterStatus.value;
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
      api.get('/jobs', { params: { all: true, status: 'all' } }),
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

const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('auth');
  router.push('/login');
};

onMounted(fetchData);
</script>