import {faker} from '@faker-js/faker'
export const generateUser = () => {

    return {
        name: faker.name.firstName(),
        email:`iyaleah${Date.now()}@gmail.com`,
        password: faker.internet.password()
    }
}

class registerPage {
    signupNameField = '[data-qa="signup-name"]'
    signupEmailField = '[data-qa="signup-email"]'
    signupPasswordField = '[data-qa="password"]'
    signupButtonField= '[data-qa="signup-button"]'
    signupTitleField = ':nth-child(4) > .top'
    signupDateOfBirthField = '[data-qa="signup-date"]'
    signupNewsletterField = '#newsletter'
    signupOffersField = '#optin'
    signupFirstNameField = '#first_name'
    signupLastNameField = '#last_name'
    signupCompanyField = '#company'
    signupAddress1Field = '#address1'
    signupAddress2Field = '#address2'
    signupCountryField = '#country'
    signupStateField = '#state'
    signupCityField = '#city'
    signupZipcodeField = '#zipcode'
    signupMobileNumberField = '#mobile_number'
    createAccountButtonField = '[data-qa="create-account"]'
    createContinueButtonField = '[data-qa="continue-button"]'
    loginEmailField = '[data-qa="login-email"]'
    loginPasswordField = '[data-qa="login-password"]'
    loginButtonField = '[data-qa="login-button"]'
    signupEmail = `iyaleah${Date.now()}@gmail.com`
    signupPassword = 'iyaleah1234'
    signupName = 'Amanda'
    signupFirstName= 'Amanda'
    signupLastName = 'Smith'
    signupCompany = 'ABC Company'
    signupAddress1 = '123 Main St'
    signupAddress2 = 'Apt 4B'
    signupCountry = 'United States'
    signupState = 'California'
    signupCity = 'Los Angeles'
    signupZipcode = '90001'
    signupMobileNumber = '1234567890'
    loginEmail = `iyaleah${Date.now()}@gmail.com`
    loginPassword = 'iyaleah1234'

    setSignupName() {
        cy.get(this.signupNameField).type(this.signupName)
    }

    setSignupEmail() {
        cy.get(this.signupEmailField).type(this.signupEmail)
    }
    setSignupPassword() {
        cy.get(this.signupPasswordField).type(this.signupPassword)
    }
    clickSignupButton() {
        cy.get(this.signupButtonField).click()
    }
    setSignupTitle() {
        cy.get(this.signupTitleField).click()
    }
    setSignupDateOfBirth() {
        cy.get(this.signupDateOfBirthField).type(this.signupDateOfBirth)
    }
    setSignupNewsletter() {
        cy.get(this.signupNewsletterField).click()
    }
    setSignupOffers() {
        cy.get(this.signupOffersField).click()
    }
    setSignupFirstName() {
        cy.get(this.signupFirstNameField).type(this.signupFirstName)
    }
    setSignupLastName() {
        cy.get(this.signupLastNameField).type(this.signupLastName)
    }
    setSignupCompany() {
        cy.get(this.signupCompanyField).type(this.signupCompany)
    }
    setSignupAddress1() {
        cy.get(this.signupAddress1Field).type(this.signupAddress1)
    }
    setSignupAddress2() {
        cy.get(this.signupAddress2Field).type(this.signupAddress2)
    }
    setSignupCountry() {
        cy.get(this.signupCountryField).select(this.signupCountry)
    }
    setSignupState() {
        cy.get(this.signupStateField).type(this.signupState)
    }
    setSignupCity() {
        cy.get(this.signupCityField).type(this.signupCity)
    }
    setSignupZipcode() {
        cy.get(this.signupZipcodeField).type(this.signupZipcode)
    }
    setSignupMobileNumber() {
        cy.get(this.signupMobileNumberField).type(this.signupMobileNumber)
    }
    clickCreateAccountButton() {
        cy.get(this.createAccountButtonField).click()
    }
    clickCreateContinueButton() {
        cy.get(this.createContinueButtonField).click()
    }
    setLoginEmail() {
        cy.get(this.loginEmailField).type(this.loginEmail)
    }
    setLoginPassword() {
        cy.get(this.loginPasswordField).type(this.loginPassword)
    }
    clickLoginButton() {
        cy.get(this.loginButtonField).click()
    }
}

export default registerPage
