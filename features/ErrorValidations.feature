Feature: ECommerce Validations

    @validation
    Scenario Outline: Placing the Order
        Given a login to Ecommerce2 application with "<username>" and "<password>"
        Then Verify error message is displayed

        Examples:
            | username                 | password     |
            | aparnaallada26@gmail.com | Swasri11!    |
            | heelo@123.com            | Inamhello@12 |

#parameterization, parallel, html, rerun failed tests.
