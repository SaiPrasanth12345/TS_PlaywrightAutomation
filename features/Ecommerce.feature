Feature: Ecommerce Website testing

    Feature Description: Created 2 test cases in samepage for parallel testing 
    (As parallel testing happens for multiple scenarios but not multiple feature files)

    @positive @e2etest
    Scenario Outline: Ecommerce testing E2E flow for Product

        Given Login to the Ecommerce Website using "<username>" and "<password>"
        When Add a product "<product>" to the cart
        Then Verify the product "<product>" is displayed in the cart
        And Enter valid details & place the order
        Then Verify the order "<product>" present in the Order History Page
        When Navigate to the Order Summary Page
        Then Verify the order present in the Order Summary Page

        Examples:
            | username       | password  | product         |
            | abad@gmail.com | P@ssword1 | iph one 13 pro   |
            #| abad@gmail.com | P@ssword1 | ADIDAS ORIGINAL |
            #| abad@gmail.com | P@ssword1 | ZARA COAT 3     |

    @negative @validation
    Scenario: Ecommerce Login Failure

        Given Login to the Ecommerce Website
        When Login with the "rahulshettyacademy123" and "Learning@830$3mK2234"
        Then validate the error message displayed "Incorrect username/password"