# GitHub 푸시에 필요한 정보

코드를 `https://github.com/foot2002/ai-smarter-marketing` 에 올리려면 **한 가지**만 준비하면 됩니다.

---

## 필요 정보: GitHub Personal Access Token (토큰 1개)

푸시는 **비밀번호 대신 토큰**으로 인증합니다. 토큰은 **채팅창에 적지 마시고**, 아래 스크립트 실행 시 **터미널에만** 입력하세요.

---

## 1단계: 토큰 만들기 (1회만)

1. **아래 링크**를 브라우저에서 엽니다.  
   → https://github.com/settings/tokens?type=beta

2. **"Generate new token"** (새 토큰 생성) 클릭.

3. **Token name**: 아무 이름이나 (예: `mini-project-push`).

4. **Expiration**: 90일 또는 1년 등 원하는 기간 선택.

5. **Repository access**:  
   - **"Only select repositories"** 선택 후  
   - **`foot2002/ai-smarter-marketing`** 저장소 하나만 선택.

6. **Permissions**에서 **Repository permissions**:
   - **Contents**: **Read and write** 로 설정.

7. **"Generate token"** 클릭 후, **한 번만 보이는 토큰 문자열**을 복사해 두세요.  
   (나중에 다시 볼 수 없으니 안전한 곳에 잠깐 저장해 두었다가, 푸시 후에는 지워도 됩니다.)

---

## 2단계: 터미널에서 푸시 실행

1. **Cursor**에서 터미널을 엽니다. (프로젝트 폴더가 맞는지 확인)

2. 아래 명령을 **그대로** 실행합니다:

   ```powershell
   .\push-with-token.ps1
   ```

3. **"GitHub Personal Access Token을 붙여넣으세요:"** 라고 나오면  
   방금 복사한 토큰을 **붙여넣고 Enter**를 누릅니다.  
   (화면에는 **** 로만 보입니다.)

4. 푸시가 끝나면  
   https://github.com/foot2002/ai-smarter-marketing  
   에서 코드가 올라갔는지 확인하면 됩니다.

---

정리: 필요한 정보는 **GitHub Personal Access Token 1개**이고,  
**채팅이 아니라 터미널에서만** `push-with-token.ps1` 실행 시 입력하면 됩니다.
