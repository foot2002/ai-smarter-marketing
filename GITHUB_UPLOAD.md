# GitHub에 프로젝트 올리기

**대상 저장소:** [https://github.com/foot2002/ai-smarter-marketing](https://github.com/foot2002/ai-smarter-marketing)

아래 순서대로 터미널(또는 PowerShell)에서 실행하세요.

---

## 1. Git 설치 확인

```powershell
git --version
```

- **에러가 나면:** [Git 다운로드](https://git-scm.com/download/win) 후 설치하고, **설치 후 터미널을 다시 열어주세요.**

---

## 2. 프로젝트 폴더로 이동

```powershell
cd c:\Users\USER\Desktop\mini-project
```

---

## 3. Git 저장소 초기화 및 첫 커밋

```powershell
git init
git add .
git commit -m "Initial commit: AI Smarter Marketing"
```

---

## 4. 원격 저장소 연결 후 푸시

아래 명령어를 **그대로** 실행하면 `foot2002/ai-smarter-marketing` 저장소로 올라갑니다.

```powershell
git remote add origin https://github.com/foot2002/ai-smarter-marketing.git
git branch -M main
git push -u origin main
```

- 첫 푸시 시 브라우저나 창에서 GitHub 로그인(또는 Personal Access Token)을 요구할 수 있습니다.

---

## 참고

- `.gitignore`에 `node_modules`, `dist`, 로그 파일 등이 포함되어 있어 이 파일들은 GitHub에 올라가지 않습니다.
- 이미 Git이 초기화되어 있다면 3번에서 `git init`은 건너뛰고 `git add .`와 `git commit`만 실행하면 됩니다.
