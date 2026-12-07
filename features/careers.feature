Feature: Careers page

Background:
  Given I open the "Careers" page

Scenario: Verify the page title
  Then the page title should be "Explore Professional Growth Opportunities | EPAM Careers"

Scenario: Verify the supporting page link
  Then the supporting page link should be displayed

Scenario: Change the amount of jobs using filters
  When I navigate to the jobs section
  And I remember the current amount of jobs
  And I select the remote jobs filter
  Then the amount of jobs should change

Scenario: Reset filters
  When I navigate to the jobs section
  And I select the remote jobs filter
  And I clear all filters
  Then the remote jobs checkbox should not be selected
