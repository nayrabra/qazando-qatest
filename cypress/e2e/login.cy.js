describe("Testes de Login", () => {
  it("Realizar o login com sucesso", () => {
    cy.visit("https://preview--click-record-test-gen-55.lovable.app/auth"); 
    cy.get('#email').type('n@b');
    cy.get('#password').type('1111111');
    cy.get('button[type="submit"]').click();
    cy.contains("Login realizado com sucesso!"); 
    cy.url().should('not.include', '/auth');
    cy.contains("Portal do Usuário"); 

  });
  it("Realizar o login com senha inválida", () => {
    cy.visit("https://preview--click-record-test-gen-55.lovable.app/auth"); 
    cy.get('#email').type('n@b');
    cy.get('#password').type('0000000'); 
    cy.get('button[type="submit"]').click();
    cy.contains("Invalid login credentials"); 
  });
  it("Realizar login com e-mail inexistente", () => {
    cy.visit("https://preview--click-record-test-gen-55.lovable.app/auth"); 
    cy.get('#email').type('n@b');
    cy.get('#password').type('1111111');
    cy.get('button[type="submit"]').click();
    cy.contains("E-mail inexistente"); 
  });

});
