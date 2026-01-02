// 이 파일의 역할: TypeScript에게 “myPackage라는 모듈이 이런 형태야” 라고 알려주는 것임
// (실제 구현 코드는 없음, 오직 타입 정보만 전달함)
interface Config {
  url: string;
}

declare module "myPackage" {
  // declare는 “이미 존재하는 코드”를 설명할 때 사용함
  //call signiture 적기 (타입 설명)
  function init(config: Config): boolean;

  function exit(code: number): number;
}
