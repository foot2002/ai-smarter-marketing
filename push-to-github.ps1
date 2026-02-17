# Git 설치 후 GitHub에 푸시하는 스크립트
# 사용법: PowerShell에서 .\push-to-github.ps1 실행
# 또는: Cursor/터미널을 다시 연 다음 이 스크립트 실행

$ErrorActionPreference = "Stop"
$projectRoot = "c:\Users\USER\Desktop\mini-project"
$gitExe = "C:\Program Files\Git\bin\git.exe"

if (-not (Test-Path $gitExe)) {
    Write-Host "Git이 아직 설치되지 않았거나 기본 경로에 없습니다." -ForegroundColor Yellow
    Write-Host "1. UAC 창이 떴다면 '예'를 눌러 Git 설치를 완료하세요." -ForegroundColor Cyan
    Write-Host "2. 설치 후 Cursor를 종료했다가 다시 열거나, 새 터미널을 연 다음 다시 이 스크립트를 실행하세요." -ForegroundColor Cyan
    exit 1
}

Set-Location $projectRoot

# Git 저장소 초기화 (이미 되어 있으면 무시됨)
& $gitExe init 2>$null

# 커밋을 위해 사용자 정보가 없으면 이 저장소에만 임시 설정 (나중에 git config --global으로 변경 가능)
$hasName = & $gitExe config user.name 2>$null
$hasEmail = & $gitExe config user.email 2>$null
if (-not $hasName) { & $gitExe config user.name "foot2002" }
if (-not $hasEmail) { & $gitExe config user.email "foot2002@users.noreply.github.com" }

& $gitExe add .
$status = & $gitExe status --short
if (-not $status) {
    # 이미 커밋된 상태일 수 있음
    $log = & $gitExe log -1 --oneline 2>$null
    if ($log) {
        Write-Host "이미 커밋된 상태입니다. 원격만 연결하고 푸시합니다." -ForegroundColor Green
    } else {
        Write-Host "커밋할 변경 사항이 없습니다." -ForegroundColor Yellow
        exit 0
    }
} else {
    & $gitExe commit -m "Initial commit: AI Smarter Marketing"
}

# 원격이 없으면 추가
try { $null = & $gitExe remote get-url origin 2>&1 } catch { }
$remote = & $gitExe remote get-url origin 2>$null
if (-not $remote) {
    & $gitExe remote add origin "https://github.com/foot2002/ai-smarter-marketing.git"
}
& $gitExe branch -M main
Write-Host "GitHub로 푸시 중... (로그인 창이 뜨면 GitHub 계정으로 로그인하세요)" -ForegroundColor Cyan
& $gitExe push -u origin main

Write-Host "완료! https://github.com/foot2002/ai-smarter-marketing 에서 확인하세요." -ForegroundColor Green
