Feature: Your projects folder
  OmniSaaS finds the websites you work on in one folder on your computer.
  Each subfolder that is a GitHub repository becomes a project, with the files in its public folder,
  its interface text in English and Arabic, and its Gherkin tests and tours.

  Scenario: Scanning brings in a new project with its files
    Given I am signed in as "You"
    And my projects folder is "C:\Sites"
    And "C:\Sites" holds "harbour-cafe" from "https://github.com/layla/harbour-cafe.git" with the files "public/menu.pdf, public/photos/front.jpg"
    When I scan my projects folder
    Then I am told "Scanned C:\Sites: 1 new, 0 updated, 2 files added, 0 removed. Read 0 messages, 0 Gherkin tests and 0 tours."
    And the project "harbour-cafe" has GitHub repository "layla/harbour-cafe"
    And the project "harbour-cafe" has live site "https://layla.github.io/harbour-cafe/"
    And "harbour-cafe" has the file "public/photos/front.jpg"

  Scenario: Scanning reads the interface text, tests and tours
    Given I am signed in as "You"
    And my projects folder is "C:\Sites"
    And "C:\Sites" holds "harbour-cafe" from "https://github.com/layla/harbour-cafe.git" with the files "public/menu.pdf"
    And the folder "harbour-cafe" has "messages/en.json" reading:
      """
      { "greeting": "Welcome in", "closing": "See you soon" }
      """
    And the folder "harbour-cafe" has "messages/ar.json" reading:
      """
      { "greeting": "أهلًا بك" }
      """
    And the folder "harbour-cafe" has "features/orders/ordering.feature" reading:
      """
      Feature: Ordering a coffee

        Scenario: A latte
          Given I order a latte

        Scenario: A flat white
          Given I order a flat white
      """
    And the folder "harbour-cafe" has "features/tours/01-welcome.feature" reading:
      """
      @tour
      Feature: Welcome to the cafe

        Scenario: The tour
          Given I am signed in as "You"
      """
    When I scan my projects folder
    Then I am told "Scanned C:\Sites: 1 new, 0 updated, 1 files added, 0 removed. Read 2 messages, 1 Gherkin tests and 1 tours."
    And "harbour-cafe" has the message "greeting" reading "Welcome in" in English and "أهلًا بك" in Arabic
    And "harbour-cafe" has the message "closing" reading "See you soon" in English and "" in Arabic
    And "harbour-cafe" has the test "Ordering a coffee" with 2 scenarios
    And "harbour-cafe" has the tour "Welcome to the cafe" with 1 scenario

  Scenario: A project already in OmniSaaS is matched by its repository
    Given I am signed in as "You"
    And my projects folder is "C:\Sites"
    And "C:\Sites" holds "goldensea" from "git@github.com:MahmoodKhalil57/goldensea.git" with the files "public/backgrounds/waves.jpg, public/menu.pdf"
    When I scan my projects folder
    Then "Golden Sea" has the file "public/menu.pdf"
    And "Golden Sea" no longer has the file "public/estimate.html"
    And the project "Golden Sea" has folder on this computer "C:\Sites\goldensea"

  Scenario: A folder that isn't a GitHub repository is skipped
    Given I am signed in as "You"
    And my projects folder is "C:\Sites"
    And "C:\Sites" holds "notes" with no GitHub remote
    When I scan my projects folder
    Then I am told "Scanned C:\Sites: 0 new, 0 updated, 0 files added, 0 removed. Read 0 messages, 0 Gherkin tests and 0 tours. Skipped 1 folder that isn't a GitHub repository."

  Scenario: The projects folder has to be set first
    Given I am signed in as "You"
    And my projects folder is ""
    When I scan my projects folder
    Then I am stopped with "Set your projects folder first."

  Scenario: Scanning needs the desktop app
    Given I am signed in as "You"
    And my projects folder is "C:\Sites"
    When I scan my projects folder in the browser
    Then I am told this needs the desktop app
