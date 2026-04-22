import { faker } from '@faker-js/faker'
import registerPage from '../POM/login'
const demo = new registerPage()
describe('Login Test', () => {
    beforeEach(() => {
        cy.visit('https://automationexercise.com/')
    })
    const generateUser = () => {
        return {
            name: faker.name.firstName(),
            email: `iyaleah${Date.now()}@gmail.com`,
            password: faker.internet.password()
        }
        }
         it('Register with valid credentials', () => {
            cy.get('a[href="/login"]').click()
            demo.setSignupName()
            demo.setSignupEmail()
            demo.clickSignupButton()
            cy.wait(10000)
            demo.setSignupTitle()
            demo.setSignupPassword()
            // demo.setSignupDateOfBirth()
            demo.setSignupNewsletter()
            demo.setSignupOffers()
            demo.setSignupFirstName()
            demo.setSignupLastName()
            demo.setSignupCompany()
            demo.setSignupAddress1()
            demo.setSignupAddress2()
            demo.setSignupCountry()
            demo.setSignupState()
            demo.setSignupCity()
            demo.setSignupZipcode()
            demo.setSignupMobileNumber()
            demo.clickCreateAccountButton()
            demo.clickCreateContinueButton()
            

         })

        it('Login with valid credentials', () => {
            cy.get('a[href="/login"]').click()
            demo.setLoginEmail()
            demo.setLoginPassword()
            demo.clickLoginButton()
        
        })
    
    })
