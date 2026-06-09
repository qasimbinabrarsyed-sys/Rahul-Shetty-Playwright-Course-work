Feature: Self Quiz
  This feature tests the self-quiz functionality using Playwright.

  Scenario: Perform self-quiz workflow
    Given I log into the application with the following credentials:
      | userName  | password  | url                                |
      | <userName> | <password> | <url>                              |
    When I add items to the cart and navigate to the cart page
    Then I proceed to checkout
    And I fill the form with the following details:
      | firstName  | lastName  | postalCode |
      | <firstName> | <lastName> | <postalCode> |
    And I confirm the order
    Then I verify the final check is successful