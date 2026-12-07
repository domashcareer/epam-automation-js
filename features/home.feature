Feature: Home page

Background:
  Given I open the "Home" page

Scenario: Verify the page title
  Then the page title should be "EPAM | Software Engineering & Product Development Services"

Scenario: Open the main hamburger menu
  When I click the hamburger menu button
  Then the side menu should be displayed

Scenario: Navigate to the Services page
  When I click the Services navigation link
  Then the page title should be "Services | EPAM"

Scenario: Change main slider pagination
  When I click the next slide button
  Then the current slide number should be "02"

Scenario: Navigate to the Contact page
  When I click the Contact button
  Then the page title should be "Learn more about EPAM and Contact Us | EPAM"

Scenario: Close cookies popup
  When I accept cookies
  Then the cookies popup should not be displayed
