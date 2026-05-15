const scenarios = [
  {
    title: "신규 리드 자동 분류",
    text: "웹사이트 문의가 들어오면 AI가 구매 의도를 분석하고 담당 영업팀에 자동으로 배정합니다.",
  },
  {
    title: "고객 응답 초안 생성",
    text: "반복되는 질문에는 브랜드 톤에 맞춘 답변 초안을 만들고, 상담원이 검토 후 전송합니다.",
  },
  {
    title: "주간 성과 리포트 요약",
    text: "여러 도구에 흩어진 지표를 모아 핵심 변화와 다음 액션을 한 문단으로 요약합니다.",
  },
];

const demoButton = document.querySelector("#demoButton");
const scenarioTitle = document.querySelector("#scenarioTitle");
const scenarioText = document.querySelector("#scenarioText");

let scenarioIndex = 0;

demoButton.addEventListener("click", () => {
  scenarioIndex = (scenarioIndex + 1) % scenarios.length;
  const scenario = scenarios[scenarioIndex];

  scenarioTitle.textContent = scenario.title;
  scenarioText.textContent = scenario.text;
});
