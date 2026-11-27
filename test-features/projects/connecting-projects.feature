Feature: Connecting a project
  Each website the business owns is a project: its GitHub repository and the address people visit.

  Scenario: Connecting a website
    Given I am signed in as "You"
    When I connect "Harbour Cafe" from "layla/harbour-cafe" at "https://layla.github.io/harbour-cafe/"
    Then the project "Harbour Cafe" has GitHub repository "layla/harbour-cafe"
    And the project "Harbour Cafe" has branch "main"

  Scenario: The repository is written as owner and name
    Given I am signed in as "You"
    When I connect "Harbour Cafe" from "harbour-cafe" at "https://layla.github.io/harbour-cafe/"
    Then the form shows "Write the repository as owner/name, for example MahmoodKhalil57/goldensea."

  Scenario: The site address is a full https address
    Given I am signed in as "You"
    When I connect "Harbour Cafe" from "layla/harbour-cafe" at "layla.github.io/harbour-cafe"
    Then the form shows "Write the full site address, starting with https:// and ending with /."


  Scenario: The files of a connected project are listed
    Given I am signed in as "You"
    Then "Golden Sea" has the file "public/backgrounds/waves.jpg"
    And "Golden Sea" has the file "public/icons/icon.svg"
    And "OmniSaaS" has the file "public/backgrounds/lighthouse.jpg"
