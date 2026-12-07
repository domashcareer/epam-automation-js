Feature: Contact page

Background:
  Given I open the "Contact" page

Scenario: Verify the page title
  Then the page title should be "Learn more about EPAM and Contact Us | EPAM"

Scenario: Display validation error when submitting the form with an empty email
  When I enter "John" into the first name field
  And I enter "Doe" into the last name field
  And I submit the contact form
  Then the validation tooltip should be displayed

Scenario Outline: Validate business email when submitting the contact form
  When I enter "John" into the first name field
  And I enter "Doe" into the last name field
  And I enter "<email>" into the email field
  And I enter "0123456789" into the phone field
  And I enter "My Company" into the company field
  And I select "Other" in the "How did you hear about EPAM?" field
  And I submit the contact form
  Then the validation tooltip visibility should be <tooltipVisibility>

  Examples:
    | email             | tooltipVisibility |
    | vasya@gmail.com   | false             |
    | vasya@company.com | true              |
