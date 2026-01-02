# TypeScript 노트 정리

## tsconfig 핵심 옵션

- include: 컴파일할 디렉터리 지정
- target: 컴파일 결과 JS 버전 지정
- lib: 사용할 실행 환경 API 지정 (ES, DOM 등)
- strict: 모든 엄격한 타입 검사 활성화
- allowJs: JS 파일도 타입 검사 허용

lib.dom.d.ts 덕분에  
document, window 같은 브라우저 API 자동완성 가능함

---

## Declaration File (.d.ts)

이미 존재하는 JS 코드의 구조를  
TypeScript에게 설명하는 파일임

- 구현 없음
- 타입 정보만 있음
- JS 라이브러리를 TS에서 안전하게 쓰기 위해 필요함

TypeScript는 .d.ts를 보고  
타입 검사와 자동완성을 제공함

---

## JSDoc + @ts-check

JS 파일에서도 TypeScript 타입 검사 사용 가능함

- @ts-check: JS 파일에 TS 타입 검사기 활성화
- JSDoc: 함수 인자와 반환 타입 설명

즉  
TS로 변환하지 않아도  
JS + JSDoc + @ts-check만으로 TypeScript 도움을 받을 수 있음
