@echo off
echo ======================================================
echo   별문장(Star-Sentence) 자동 배포 마법사
echo ======================================================
echo.
echo 1. GitHub 저장소를 자동으로 생성하고 코드를 올립니다.
echo (로그인이 안 되어 있다면 브라우저가 열릴 수 있습니다.)
echo.
set /p REPO_NAME="생성할 저장소 이름을 입력하세요 (기본값: star-sentence): "
if "%REPO_NAME%"=="" set REPO_NAME=star-sentence

echo.
echo [1/3] GitHub CLI를 확인 중...
gh --version >nul 2>&1
if %errorlevel% neq 0 (
    echo GitHub CLI(gh)가 설치되어 있지 않습니다.
    echo https://cli.github.com/ 에서 설치 후 다시 실행해 주세요.
    pause
    exit
)

echo [2/3] GitHub 저장소 생성 및 푸시 중...
gh repo create %REPO_NAME% --public --source=. --remote=origin --push

echo [3/3] Vercel 배포 시작...
npx vercel --prod --yes

echo.
echo ======================================================
echo   배포 작업이 완료되었습니다! 
echo   위의 출력 결과에서 Vercel URL을 확인해 보세요.
echo ======================================================
pause
