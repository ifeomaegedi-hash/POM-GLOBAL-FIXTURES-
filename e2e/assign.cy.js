let el
describe('GLOBAL FIXTURE', () => {
  beforeEach(function () {
    cy.visit('https://www.saucedemo.com/')
    cy.fixture('credent').then((sel)=>{
            el=sel
        })
      })  

  it('Login with standard user', function () {
    cy.get(el.usernamefield).type(el.standard)
    cy.get(el.passwordfield).type(el.password)
    cy.get(el.loginbutton).click()
    cy.url().should('include', '/inventory')
  })

  it('Login with locked out user', function () {
    cy.get(el.usernamefield).type(el.locked)
    cy.get(el.passwordfield).type(el.password)
    cy.get(el.loginbutton).click()
    cy.get('[data-test="error"]').should('be.visible')
  })

  it('Login with problem user', function () {
    cy.get(el.usernamefield).type(el.problem)
    cy.get(el.passwordfield).type(el.password)
    cy.get(el.loginbutton).click()
    cy.url().should('include', '/inventory')
  })
})