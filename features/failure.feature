Feature: Failure
  @fail
  Scenario Outline: Fail-Check
    Given Go to the site "<url>"
    When add "<username>" and "<password>"
    Then Get Error
    
    Examples:
        | url | username          | password            | 
        | https://rahulshettyacademy.com/loginpagePractise/ | hello@gmail.com   | password123321      | 
        | https://rahulshettyacademy.com/loginpagePractise/ | yellow@gmail.com  | wrongpasswordagain  |