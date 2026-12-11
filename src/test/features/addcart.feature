Feature: Products Test

  Background:
    Given User navigates to the application
    And User click on the login link

    Scenario Outline: Add to cart
        And User enter the username as "<username>"
        And User enter the password as "<password>"
        When User click on the login button
        And User search for "<dress>"
        Then Click add cart button
        When Products added view my cart "<dress>"

        Examples:
            | username | password | dress |
            | standard_user  | secret_sauces  | Sauce Labs Backpack  |
            | standard_user  | secret_sauce  | Sauce Labs Bike Light  |
