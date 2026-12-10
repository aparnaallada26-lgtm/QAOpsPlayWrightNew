Feature: ECommerce Validations

    @Regression
    Scenario: Placing the Order
        Given a login to Ecommerce application with "aparnaallada26@gmail.com" and "Swasri11!"
        When Add "ZARA COAT 3" to the cart
        Then Verify "ZARA COAT 3" is displayed in the cart
        When Enter valid details and place the order
        Then Verify order details in the order history page


    @validation
    Scenario Outline: Placing the Order
        Given a login to Ecommerce2 application with "<username>" and "<password>"
        Then Verify error message is displayed

        Examples:
            | username                 | password     |
            | aparnaallada26@gmail.com | Swasri11!    |
            | heelo@123.com            | Inamhello@12 |