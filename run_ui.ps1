$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")
$utf8NoBom = New-Object System.Text.UTF8Encoding $false
$homePath = "C:\jobhub\frontend\src\views\HomeView.vue"
$content = [System.IO.File]::ReadAllText($homePath, $utf8NoBom)

$startMarker = '<!-- Compact 3-Step Strip Inside Hero Banner -->'
$idxStart = $content.IndexOf($startMarker)
$idxEnd = $content.IndexOf('</section>', $idxStart)

if ($idxStart -gt 0 -and $idxEnd -gt $idxStart) {
  $decoratedSteps = @"
<!-- Compact 3-Step Strip Inside Hero Banner -->
        <div class="mt-4 pt-3">
          <div class="row g-2 g-md-3 align-items-stretch">
            <div class="col-md-4">
              <div class="h-100 d-flex align-items-center justify-content-between p-3 rounded-4 shadow-sm" style="background: rgba(255, 255, 255, 0.75); backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.9);">
                <div class="d-flex align-items-center gap-3">
                  <div class="rounded-3 d-flex align-items-center justify-content-center text-white flex-shrink-0 shadow-sm" style="width: 40px; height: 40px; background: linear-gradient(135deg, #2563eb, #1d4ed8);">
                    <i class="bi bi-search"></i>
                  </div>
                  <div>
                    <div class="fw-bold text-dark" style="font-size: 0.88rem;">1. ค้นหาตำแหน่งที่ใช่</div>
                    <div class="text-secondary" style="font-size: 0.75rem;">กรองตามประเภทงานและพื้นที่ที่ต้องการ</div>
                  </div>
                </div>
                <i class="bi bi-chevron-right text-primary opacity-50 d-none d-md-inline"></i>
              </div>
            </div>

            <div class="col-md-4">
              <div class="h-100 d-flex align-items-center justify-content-between p-3 rounded-4 shadow-sm" style="background: rgba(255, 255, 255, 0.75); backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.9);">
                <div class="d-flex align-items-center gap-3">
                  <div class="rounded-3 d-flex align-items-center justify-content-center text-white flex-shrink-0 shadow-sm" style="width: 40px; height: 40px; background: linear-gradient(135deg, #10b981, #059669);">
                    <i class="bi bi-file-earmark-arrow-up-fill"></i>
                  </div>
                  <div>
                    <div class="fw-bold text-dark" style="font-size: 0.88rem;">2. อัปโหลด Resume & กดสมัคร</div>
                    <div class="text-secondary" style="font-size: 0.75rem;">แนบ PDF ยื่นตรงถึงบริษัทได้ใน 1 นาที</div>
                  </div>
                </div>
                <i class="bi bi-chevron-right text-success opacity-50 d-none d-md-inline"></i>
              </div>
            </div>

            <div class="col-md-4">
              <div class="h-100 d-flex align-items-center justify-content-between p-3 rounded-4 shadow-sm" style="background: rgba(255, 255, 255, 0.75); backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.9);">
                <div class="d-flex align-items-center gap-3">
                  <div class="rounded-3 d-flex align-items-center justify-content-center text-white flex-shrink-0 shadow-sm" style="width: 40px; height: 40px; background: linear-gradient(135deg, #f59e0b, #d97706);">
                    <i class="bi bi-check2-circle"></i>
                  </div>
                  <div>
                    <div class="fw-bold text-dark" style="font-size: 0.88rem;">3. ติดตามสถานะ & รอสัมภาษณ์</div>
                    <div class="text-secondary" style="font-size: 0.75rem;">เช็กความคืบหน้าใบสมัครได้ตลอดเวลา</div>
                  </div>
                </div>
                <span class="badge rounded-pill bg-warning-subtle text-warning-emphasis border border-warning-subtle d-none d-xl-inline" style="font-size: 0.68rem;">ไวทันใจ</span>
              </div>
            </div>
          </div>
        </div>
      </div>
"@
  $content = $content.Substring(0, $idxStart) + $decoratedSteps + $content.Substring($idxEnd)
}

[System.IO.File]::WriteAllText($homePath, $content, $utf8NoBom)
docker restart jobhub_frontend
Start-Sleep -Seconds 3
git add .
git commit -m "Decorate 3-step guide with glassmorphism cards inside hero banner"
git push
Write-Host "เสร็จสมบูรณ์! กด Ctrl+F5 ที่หน้าเว็บได้เลยครับ" -ForegroundColor Green
