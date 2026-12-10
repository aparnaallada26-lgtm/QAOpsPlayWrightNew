Feature: Ecommerce validations

  Scenario: Placing the Order
    Given a login to Ecommerce application with "aparnaallada26@gmail.com" and "Swasri11!"
    When Add "zara coat 3" to Cart
    Then Verify "zara coat 3" is displayed in the Cart
    When Enter valid details and place the order
    Then Verify the order is present in the OrderHistory
 