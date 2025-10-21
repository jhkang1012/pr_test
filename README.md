# 개인 브랜딩 모바일 랜딩 페이지

조명 기법으로 시청자에게 정확한 상품의 색상을 전달하는 전문가를 위한 개인 브랜딩 랜딩 페이지입니다.

## 🎯 프로젝트 개요

이 프로젝트는 조명과 컬러 전문가의 개인 브랜딩을 효과적으로 전달하고, 잠재 고객과의 커피챗 및 문의를 유도하기 위한 모바일 우선 랜딩 페이지입니다.

## ✨ 주요 기능

### 1. Hero 섹션
- 명확한 브랜딩 메시지 전달
- 프로필 이미지와 함께 전문성 강조
- 커피챗 신청 CTA 버튼

### 2. 전문성 콘텐츠 섹션
- **주제 1: 그림자를 활용한 빛의 방향**
  - 조명 기법을 통한 입체감과 질감 극대화
  - 빛과 그림자를 활용한 시각적 효과
  
- **주제 2: 컬러를 통한 풍부한 구성**
  - 적절한 컬러 활용으로 상품 매력도 증대
  - 브랜드 아이덴티티 강화

### 3. 문의/커피챗 섹션
- 필수 입력 항목 검증 (성함 및 소속, 전화번호)
- 실시간 폼 유효성 검사
- 전화번호 자동 포맷팅 (010-1234-5678)
- 제출 완료 시 성공 메시지 표시

## 🛠 기술 스택

- **HTML5**: 시맨틱 마크업
- **CSS3**: 
  - 모바일 우선 반응형 디자인
  - CSS Grid & Flexbox
  - CSS Variables (Custom Properties)
  - 애니메이션 및 트랜지션
- **Vanilla JavaScript**:
  - 폼 유효성 검사
  - 부드러운 스크롤 (Smooth Scroll)
  - Intersection Observer API
  - 전화번호 자동 포맷팅

## 📱 반응형 디자인

- **모바일 (< 768px)**: 세로 스택 레이아웃
- **태블릿 (768px - 1024px)**: 2단 레이아웃
- **데스크톱 (> 1024px)**: 최적화된 가로 레이아웃

## 🎨 디자인 시스템

### 컬러 팔레트
- **Primary**: Black (#0a0a0a) - 전문성과 신뢰성
- **Secondary**: White (#ffffff) - 깔끔함과 명료함
- **Accent**: Gold (#d4af37) - 프리미엄 느낌과 조명 이미지

### 타이포그래피
- 시스템 폰트 스택 (Malgun Gothic, Apple SD Gothic Neo 포함)
- 모바일 환경에 최적화된 가독성

## 🚀 사용 방법

1. 프로젝트 폴더를 로컬에 다운로드합니다
2. `index.html` 파일을 웹 브라우저에서 엽니다
3. 또는 라이브 서버를 실행합니다:
   ```bash
   # Python 3의 경우
   python -m http.server 8000
   
   # Node.js의 경우 (live-server 설치 필요)
   npx live-server
   ```

## 📁 프로젝트 구조

```
prd/
├── index.html          # 메인 HTML 파일
├── styles.css          # 스타일시트
├── script.js           # JavaScript 기능
├── assets/             # 이미지 및 미디어 파일
│   ├── profile.jpg     # 프로필 이미지
│   ├── light-shadow.jpg # 조명/그림자 이미지
│   └── color-palette.jpg # 컬러 팔레트 이미지
└── README.md           # 프로젝트 문서
```

## 🎯 구현된 기능

### JavaScript 기능
- ✅ CTA 버튼 클릭 시 문의 폼으로 부드러운 스크롤
- ✅ 폼 필수 항목 검증 (성함, 전화번호)
- ✅ 실시간 입력 검증 및 에러 메시지
- ✅ 전화번호 자동 포맷팅 (010-XXXX-XXXX)
- ✅ 폼 제출 후 성공 메시지 표시
- ✅ Intersection Observer를 활용한 스크롤 애니메이션

### CSS 기능
- ✅ 모바일 우선 반응형 레이아웃
- ✅ 부드러운 애니메이션 효과
- ✅ 호버 효과 및 인터랙션
- ✅ 그라데이션 및 시각적 효과
- ✅ 최적화된 타이포그래피

## 📝 커스터마이징

### 이미지 교체
`assets/` 폴더의 SVG 이미지를 실제 사진으로 교체하세요:
- `profile.jpg`: 프로필 사진
- `light-shadow.jpg`: 조명 기법 샘플 이미지
- `color-palette.jpg`: 컬러 작업 샘플 이미지

### 컬러 변경
`styles.css`의 CSS Variables를 수정하여 컬러를 변경할 수 있습니다:
```css
:root {
    --color-black: #0a0a0a;
    --color-white: #ffffff;
    --color-gold: #d4af37;
    /* ... */
}
```

### 폼 제출 처리
`script.js`의 폼 제출 이벤트 핸들러를 수정하여 실제 서버로 데이터를 전송할 수 있습니다:
```javascript
// 현재는 콘솔에 로그만 출력
console.log('Form submitted:', formData);

// 서버로 전송하려면:
// fetch('/api/contact', {
//     method: 'POST',
//     body: JSON.stringify(formData)
// })
```

## 🌟 특징

- **성능 최적화**: 경량 코드와 SVG 이미지 사용
- **접근성**: 시맨틱 HTML과 ARIA 레이블 고려
- **사용자 경험**: 직관적인 네비게이션과 부드러운 애니메이션
- **모던 디자인**: 블랙/화이트/골드의 세련된 컬러 조합

## 📄 라이선스

이 프로젝트는 개인 브랜딩 용도로 제작되었습니다.

## 📞 문의

웹사이트의 커피챗 신청 폼을 통해 연락주세요!

