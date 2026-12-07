Feature: Ecommerce Website Negative Scenario testing

    Feature Description: Testing of a Ecommerce Website E2E flow from adding product to shipping

    @negative @validation
    Scenario Outline: Ecommerce Login Failure

        Given Login to the Ecommerce Website
        When Login with the "<username>" and "<password>"
        Then validate the error message displayed "Incorrect username/password"

        Examples:
            | username              | password             |
            | rahulshettyacademy123 | Learning@830$3mK2234 |
            | abad@gmail.com        | P@ssword1            |
            | rahulshettyacademy    | Learning             |
