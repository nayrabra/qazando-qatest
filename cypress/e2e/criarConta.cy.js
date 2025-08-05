describe("Testes de Criaçao de conta", () => {
  it("Criar conta com e-mail já cadastrado", () => {
    cy.visit("https://preview--click-record-test-gen-55.lovable.app/auth"); 
    cy.contains("Não tem uma conta?").click(); 
    cy.get('#fullName').type('Gabriela');
    cy.get('#email').type('gabriela@gmail.com');
    cy.get('#password').type('123456');
    cy.get('#confirmPassword').type('123456');
    cy.contains('button', 'Criar Conta').click();
    cy.contains('User already registered');
  });
  it("Criar conta com senhas diferentes", () => {
    cy.visit("https://preview--click-record-test-gen-55.lovable.app/auth"); 
    cy.contains("Não tem uma conta?").click(); 
    cy.get('#fullName').type('Joyce');
    cy.get('#email').type('joyce@gmail.com');
    cy.get('#password').type('123456');
    cy.get('#confirmPassword').type('12345');
    cy.contains('button', 'Criar Conta').click();
    cy.contains('As senhas não coincidem');
  });
  it("Criar conta com e-mail inexistente", () => {
    cy.visit("https://preview--click-record-test-gen-55.lovable.app/auth"); 
    cy.contains("Não tem uma conta?").click(); 
    cy.get('#fullName').type('Nayra');
    cy.get('#email').type('nayra@g');
    cy.get('#password').type('123456');
    cy.get('#confirmPassword').type('123456');
    cy.contains('button', 'Criar Conta').click();
    cy.contains('E-mail não existe');
  });
  it("Criar conta com e-mail sem arroba", () => {
    cy.visit("https://preview--click-record-test-gen-55.lovable.app/auth"); 
    cy.contains("Não tem uma conta?").click(); 
    cy.get('#fullName').type('Nayra');
    cy.get('#email').type('nayra');
    cy.get('#password').type('123456');
    cy.get('#confirmPassword').type('123456');
    cy.contains('button', 'Criar Conta').click();
    cy.contains('Inclua um "@" no endereço de e-mail. "nayra" está com um "@" faltando.').should('be.visible');
  });
  it("Criar conta abaixo de 6 dígitos", () => {
    cy.visit("https://preview--click-record-test-gen-55.lovable.app/auth"); 
    cy.contains("Não tem uma conta?").click(); 
    cy.get('#fullName').type('Nayra');
    cy.get('#email').type('nayra@yahoo');
    cy.get('#password').type('12345');
    cy.get('#confirmPassword').type('12345');
    cy.contains('button', 'Criar Conta').click();
    cy.contains('Password should be at least 6 characters.');
  });
});