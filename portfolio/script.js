// 경험 하나의 정보를 관리하고 유효성을 검사하는 클래스
class Experience {
    constructor({ type, title, description } = {}) {

        // 앞뒤 공백 제거
        this.type = typeof type === "string" ? type.trim() : type;
        this.title = typeof title === "string" ? title.trim() : title;
        this.description = typeof description === "string" ? description.trim(): description;
    }

    // 경험 데이터가 올바른지 확인
    validate() {

        // 허용되는 경험 유형
        const validTypes = [
            "CLASS",
            "ACTIVITY",
            "SELF STUDY",
            "AWARD"
        ];

        // 경험 유형 검사
        if (!validTypes.includes(this.type)) {
            throw new Error("올바르지 않은 경험 유형입니다.");
        }

        // 제목 검사
        if (typeof this.title !== "string" || this.title.trim() === "") {
            throw new Error("경험 제목을 입력해야 합니다.");
        }

        // 설명 검사
        if (typeof this.description !== "string" || this.description.trim() === "") {
            throw new Error("경험 설명을 입력해야 합니다.");
        }

        return true;
    }
}

// 여러 경험 객체를 관리하는 클래스
class ExperienceManager {
  constructor() {
      this.experiences = [];
  }

  // 새로운 경험 추가
  add(experience) {
    try {
      // Experience 객체인지 확인
    if (!(experience instanceof Experience)) {
      throw new Error("Experience 객체만 등록할 수 있습니다.");
    }

    // 데이터가 올바른지 검사
    experience.validate();

    // 검사에 통과한 경우에만 배열에 추가
    this.experiences.push(experience);

    } catch (error) {
      console.warn("경험 등록 거부:", error.message);
    }

  }

  // 전체 경험 목록 반환
  getAll() {
    return [...this.experiences];
  }
  getByType(type){

    //전체를 누르면 전부다 반환
    if(type === "ALL"){
      return this.getAll();
    }
    return this.experiences.filter(experience => experience.type === type);
  }
}

// 경험 데이터를 HTML 화면에 출력하는 클래스
class ExperienceRenderer {
  constructor(container) {
      this.container = container;
  }

  // 경험 목록을 화면에 표시
  render(experiences) {
      // 기존 화면 초기화
      this.container.replaceChildren();

      //표시할 경험이 없는 경우
      if(experiences.length === 0){
        const message = document.createElement("p");
        message.className = "record-empty";
        message.textContent = "아직 기록이 없습니다.."

        this.container.appendChild(message);
        return;
      }

      // 경험 하나씩 HTML 요소 생성
      experiences.forEach(experience => {

          const article = document.createElement("article");
          article.className = "record-item";

          const type = document.createElement("p");
          type.className = "record-type";
          type.textContent = experience.type;

          const content = document.createElement("div");

          const title = document.createElement("h3");
          title.textContent = experience.title;

          const description = document.createElement("p");
          description.textContent = experience.description;

          // HTML 요소 연결
          content.append(title, description);
          article.append(type, content);

          // 최종적으로 화면에 추가
          this.container.appendChild(article);
      });
  }
}

// 경험 관리 객체 생성
const experienceManager = new ExperienceManager();

// 기존 포트폴리오의 경험 데이터 추가
experienceManager.add(new Experience({
    type: "CLASS",
    title: "자료구조, 시간복잡도",
    description: "과제를 해결하면서 효율적인 코드 작성 방법과 시간복잡도의 중요성을 이해하게 되었습니다."
}));

// 새로운 객체 추가
experienceManager.add(new Experience({
    type: "CLASS",
    title: "객체지향 프로그래밍",
    description: "객체간의 협력을 통하여 코드를 작성하는 것이 더욱 코드를 효율적으로 만들고 가독성을 높일 수 있다는 것을 알게되었습니다."
}));

experienceManager.add(new Experience({
    type: "ACTIVITY",
    title: "팀 프로젝트, 외대 커뮤니티 사이트",
    description: "팀 프로젝트에서 자료 조사와 프론트엔드를 담당하여 사이트 제작에 기여했습니다."
}));

experienceManager.add(new Experience({
    type: "SELF STUDY",
    title: "AI 관련 지식",
    description: "빠르게 성장하는 AI 기술을 이해하기 위해 관련 지식을 꾸준히 학습하고 있습니다."
}));
// 없는 제목 객체
experienceManager.add(new Experience({
    type: "AWARD",
    title: " ",
    description: "제목 검증 테스트"
}));
// 없는 유형 객체
experienceManager.add(new Experience({
    type: "TEST",
    title: "유형 검사",
    description: "유형 테스트"
}));

// HTML에서 경험을 표시할 영역 가져오기
const recordContainer = document.querySelector("#record-list");

// 화면 출력 객체 생성
const experienceRenderer = new ExperienceRenderer(recordContainer);

// 필터 버튼 가져오기
const filterButtons = document.querySelectorAll(".filter-button");

// 필터 실행 함수
function applyFilter(type) {

    // ExperienceManager에게 해당 유형의 목록 요청
    const filteredExperiences = experienceManager.getByType(type);

    // ExperienceRenderer에게 결과 출력 요청
    experienceRenderer.render(filteredExperiences);

    // 선택된 버튼 디자인 변경
    filterButtons.forEach(button => {

        const isSelected = button.dataset.filter === type;

        button.classList.toggle("is-active", isSelected);

        button.setAttribute("aria-pressed", String(isSelected));
    });
}

// 각 버튼에 클릭 이벤트 등록
filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // 클릭한 버튼의 유형 전달
        applyFilter(button.dataset.filter);

    });

});

// 최초 실행 시 전체 경험 표시
applyFilter("ALL");