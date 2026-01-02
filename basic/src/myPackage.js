// @ts-check
// 위 주석은 자바스크립트 파일을 타입스크립트처럼 검사하라고 지시하는 옵션임
// -> JS 파일인데도, TypeScript 타입 검사기를 켜겠다는 뜻임
// 에디터에서 타입 에러, 자동완성, 경고 같은 걸 보여줌

/**
 * Initializes the project
 * @param {object} config
 * @param {boolean} config.debug
 * @param {string} config.url
 * @returns boolean
 */

// 타입스크립트가 위 코멘트를 읽고 타입을 체크해줄 것임.
// -> 즉, 너는 타입스크립트 코드만을 작성할 필요가 없음. 그냥 자바 스크립트 파일 안에 JsDoc 주석만 더하면 타입스크립트가 도와줄 것임

export function init(config) {
  return true;
}

// 이 함수는 code 라는 입력값을 받고 타입은 number이고, number을 return할 것이다.
/**
 * Exit the program
 * @param {number} code
 * @returns {number}
 */

export function exit(code) {
  return code + 1;
}
