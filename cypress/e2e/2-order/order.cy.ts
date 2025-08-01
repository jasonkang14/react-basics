describe("주문 화면", () => {
  it("사용자는 배달/포장 중 원하는 유형을 선택할 수 있다", () => {
    // given - 로그인 후 메인 화면에 접근한다
    cy.visit("/");

    // when - 사용자가 배달/포장 중 원하는 유형을 선택한다
    cy.get("[data-cy=deliveryBtn]").should("be.visible").as("deliveryBtn");
    cy.get("[data-cy=pickupBtn]").should("be.visible").as("pickupBtn");

    cy.get("@deliveryBtn").click();

    // then - 음식 종류 페이지로 이동한다
    cy.url().should("include", "/food-type");
  });

  it("사용자는 음식 종류를 선택할 수 있다", () => {
    // given - 배달/포장 중 배달을 선택한 후 음식 종류 페이지에 접근한다
    cy.visit("/food-type");

    // when - 사용자가 음식 종류를 선택한다
    cy.intercept(
      { method: "GET", url: "/restaurant/food-type" },
      { fixture: "food-type-list.json" }
    );

    cy.get("[data-cy=1]").should("be.visible").as("pizzaBtn");
    cy.get("@pizzaBtn").click();

    // then - 음식 목록 페이지로 이동한다
    cy.url().should("include", "/food-type/1");
  });

  it("사용자는 원하는 레스토랑을 선택할 수 있다", () => {
    // given - 음식 종류 페이지에 접근한다
    cy.visit("/food-type/1");

    // when - 사용자가 원하는 레스토랑을 선택한다
    cy.intercept(
      { method: "GET", url: "/restaurant/food-type/1" },
      { fixture: "restaurant-list.json" }
    );

    cy.fixture("restaurant-list.json").then((restaurantList) => {
      cy.get(`[data-cy=${restaurantList[0].id}]`)
        .should("be.visible")
        .as("restaurantBtn");
      cy.get("@restaurantBtn").click();

      cy.url().should("include", `/restaurant/${restaurantList[0].id}`);
    });
  });

  it("사용자는 원하는 메뉴를 장바구니에 담고, 원하는 수량을 변경할 수 있다", () => {
    cy.visit("/restaurant/1");

    cy.intercept(
      { method: "GET", url: "/restaurant/1" },
      { fixture: "menu.json" }
    );

    cy.fixture("menu.json").then((menu) => {
      cy.get(`[data-cy=${menu.menu_set[0].id}]`)
        .should("be.visible")
        .as("menuBtn");
      cy.get("@menuBtn").click();

      cy.url().should("include", "/order");
      cy.get("[data-cy=counter]").as("counter");
      cy.get("@counter").should("contain", 1);
      cy.get("[data-cy=incrementBtn]").should("be.visible").click();
      cy.get("@counter").should("contain", 2);
      cy.get("[data-cy=decrementBtn]").should("be.visible").click();
      cy.get("@counter").should("contain", 1);

      cy.get("[data-cy=completeBtn]").should("be.visible").click();

      cy.location("pathname").should("eq", "/");
    });
  });
});
