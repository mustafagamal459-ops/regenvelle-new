Write-Host "`n🔍 بدء الفحص الشامل..." -ForegroundColor Cyan

# ===== 1. فحص TypeScript =====
Write-Host "`n[1/6] فحص أخطاء TypeScript..." -ForegroundColor Yellow
$tsc = npx tsc --noEmit 2>&1
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ لا توجد أخطاء في TypeScript" -ForegroundColor Green
} else {
    Write-Host "❌ أخطاء TypeScript:" -ForegroundColor Red
    Write-Host $tsc
}

# ===== 2. فحص الثغرات =====
Write-Host "`n[2/6] فحص الثغرات الأمنية..." -ForegroundColor Yellow
npm audit --audit-level=high 2>&1 | Out-Null
if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ لا توجد ثغرات خطيرة" -ForegroundColor Green
} else {
    Write-Host "⚠️ فيه ثغرات — راجع npm audit" -ForegroundColor Yellow
}

# ===== 3. فحص الحزم القديمة =====
Write-Host "`n[3/6] الحزم القديمة..." -ForegroundColor Yellow
$outdated = npm outdated 2>&1
if ($outdated) {
    Write-Host "⚠️ حزم محتاجة تحديث:" -ForegroundColor Yellow
    Write-Host $outdated
} else {
    Write-Host "✅ كل الحزم محدثة" -ForegroundColor Green
}

# ===== 4. فحص الملفات الأساسية =====
Write-Host "`n[4/6] الملفات الأساسية..." -ForegroundColor Yellow
$required = @(
    "package.json", "index.html", "vite.config.ts", "tsconfig.json",
    "src\App.tsx", "src\main.tsx", "src\index.css",
    "src\components\Logo.tsx"
)
$missing = @()
foreach ($f in $required) {
    if (Test-Path $f) {
        Write-Host "  ✅ $f" -ForegroundColor Green
    } else {
        Write-Host "  ❌ ناقص: $f" -ForegroundColor Red
        $missing += $f
    }
}

# ===== 5. فحص الملفات الناقصة (SEO/PWA) =====
Write-Host "`n[5/6] ملفات SEO والـ PWA..." -ForegroundColor Yellow
$seoFiles = @("public\robots.txt", "public\sitemap.xml", "public\favicon.ico", "public\logo.png")
foreach ($f in $seoFiles) {
    if (Test-Path $f) {
        Write-Host "  ✅ $f" -ForegroundColor Green
    } else {
        Write-Host "  ⚠️ ناقص: $f" -ForegroundColor Yellow
    }
}

# ===== 6. فحص محتوى public =====
Write-Host "`n[6/6] محتوى فولدر public:" -ForegroundColor Yellow
if (Test-Path "public") {
    $files = Get-ChildItem "public" -File
    if ($files) {
        foreach ($f in $files) {
            Write-Host "  📷 $($f.Name) ($([math]::Round($f.Length/1KB, 1)) KB)" -ForegroundColor White
        }
    } else {
        Write-Host "  ⚠️ فولدر public فاضي" -ForegroundColor Yellow
    }
} else {
    Write-Host "  ❌ فولدر public مش موجود" -ForegroundColor Red
}

# ===== ملخص نهائي =====
Write-Host "`n================================" -ForegroundColor Cyan
Write-Host "📊 ملخص الفحص" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
if ($missing.Count -eq 0) {
    Write-Host "✅ كل الملفات الأساسية موجودة" -ForegroundColor Green
} else {
    Write-Host "❌ ملفات ناقصة: $($missing.Count)" -ForegroundColor Red
}
Write-Host "`n✅ انتهى الفحص — لو فيه أخطاء حمراء ابعتلي الصورة" -ForegroundColor Green