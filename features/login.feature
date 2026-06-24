Feature: Login
  As a user I want to authenticate so I can access the secure area

  Background:
    Given I am on the login page

  Scenario: Successful login with valid credentials
    When I login with username "tomsmith" and password "SuperSecretPassword!"
    Then I should see a secure area message

  Scenario: Login fails with invalid password
    When I login with username "tomsmith" and password "wrongpass"
    Then I should see an error message

  Scenario: Login fails with empty credentials
    When I login with username "" and password ""
    Then I should see an error message
