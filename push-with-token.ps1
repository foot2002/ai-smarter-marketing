# GitHub Personal Access Token으로 푸시 (토큰은 터미널에서만 입력)
$ErrorActionPreference = "Stop"
$gitExe = "C:\Program Files\Git\bin\git.exe"
$repoUrl = "https://github.com/foot2002/ai-smarter-marketing.git"
$projectRoot = "c:\Users\USER\Desktop\mini-project"

Set-Location $projectRoot

Write-Host ""
Write-Host "GitHub 푸시를 위해 Personal Access Token이 필요합니다." -ForegroundColor Cyan
Write-Host "토큰이 없다면: https://github.com/settings/tokens?type=beta 에서 생성하세요." -ForegroundColor Gray
Write-Host ""

$token = Read-Host "GitHub Personal Access Token을 붙여넣으세요" -AsSecureString
$BSTR = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($token)
$plainToken = [System.Runtime.InteropServices.Marshal]::PtrToStringAuto($BSTR)
[System.Runtime.InteropServices.Marshal]::ZeroFreeBSTR($BSTR)

if ([string]::IsNullOrWhiteSpace($plainToken)) {
    Write-Host "토큰이 비어 있습니다. 종료합니다." -ForegroundColor Red
    exit 1
}

# 토큰을 URL에 넣어서 푸시 (한 번만 사용 후 제거)
$urlWithToken = "https://${plainToken}@github.com/foot2002/ai-smarter-marketing.git"
& $gitExe push $urlWithToken main 2>&1 | ForEach-Object { Write-Host $_ }
$pushExit = $LASTEXITCODE

# 원격 URL은 토큰 없이 유지
& $gitExe remote set-url origin $repoUrl 2>$null

if ($pushExit -eq 0) {
    & $gitExe branch --set-upstream-to=origin/main main 2>$null
    Write-Host ""
    Write-Host "푸시 완료: https://github.com/foot2002/ai-smarter-marketing" -ForegroundColor Green
} else {
    Write-Host ""
    Write-Host "푸시 실패. 토큰 권한(Contents: Read and write)과 저장소 이름을 확인하세요." -ForegroundColor Red
    exit 1
}
