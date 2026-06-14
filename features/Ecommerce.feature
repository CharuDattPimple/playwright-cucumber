Feature: Validation of Ecommerce Website

    Scenario Outline: Place the order
        Given Login to Ecommerce website with "<username>" and "<password>"
        When User adds "<product>" to cart
        Then Verify "<product>" is displayed in cart
        When User enters valid details and place the order
        Then Verify order is present in Order History

        Examples:
            | username             | password | product     |
            | ironman007@gmail.com | Hello123 | ZARA COAT 3 |