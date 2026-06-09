Feature: E2E with Page Objects
    @e2e
  Scenario: From login to order confirmation
    Given Logging into the "https://rahulshettyacademy.com/client/#/auth/login" with the right username and password: "qasimbinabrarsyed@gmail.com" and "Code!2345"
    When I add "ZARA COAT 3" into the cart from dashboard
    Then I verify that the product is present in the cart
    When I add information "checkoutList" on the checkout page
    Then I verify that the order is placed
    Then I also verify that order in the Orders Page

    @fail
  Scenario Outline: Fail-Check
    Given Go to the site "<url>"
    When add "<username>" and "<password>"
    Then Get Error
    
    Examples:
        | url | username          | password            | 
        | https://rahulshettyacademy.com/loginpagePractise/ | hello@gmail.com   | password123321      | 
        | https://rahulshettyacademy.com/loginpagePractise/ | yellow@gmail.com  | wrongpasswordagain  |