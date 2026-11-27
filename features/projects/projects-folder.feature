Feature: Your projects folder
  OmniSaaS finds the websites you work on in one folder on your computer.
  Each subfolder that is a GitHub repository becomes a project, with the files in its public folder.

  Scenario: Scanning brings in a new project with its files
    Given I am signed in as "You"
    And my projects folder is "C:\Sites"
    And "C:\Sites" holds "harbour-cafe" from "https://github.com/layla/harbour-cafe.git" with the files "public/menu.pdf, public/photos/front.jpg"
    When I scan my projects folder
    Then I am told "Scanned C:\Sites: 1 new, 0 updated, 2 files added, 0 removed."
    And the project "harbour-cafe" has GitHub repository "layla/harbour-cafe"
    And the project "harbour-cafe" has live site "https://layla.github.io/harbour-cafe/"
    And "harbour-cafe" has the file "public/photos/front.jpg"

  Scenario: A project already in OmniSaaS is matched by its repository
    Given I am signed in as "You"
    And my projects folder is "C:\Sites"
    And "C:\Sites" holds "goldensea" from "git@github.com:MahmoodKhalil57/goldensea.git" with the files "public/backgrounds/waves.jpg, public/menu.pdf"
    When I scan my projects folder
    Then "Golden Sea" has the file "public/menu.pdf"
    And "Golden Sea" no longer has the file "public/estimate.html"
    And "public/backgrounds/waves.jpg" on "Golden Sea" now shows "seaport.jpg"
    And the project "Golden Sea" has folder on this computer "C:\Sites\goldensea"

  Scenario: A folder that isn't a GitHub repository is skipped
    Given I am signed in as "You"
    And my projects folder is "C:\Sites"
    And "C:\Sites" holds "notes" with no GitHub remote
    When I scan my projects folder
    Then I am told "Scanned C:\Sites: 0 new, 0 updated, 0 files added, 0 removed. Skipped 1 folder that isn't a GitHub repository."

  Scenario: The projects folder has to be set first
    Given I am signed in as "You"
    When I scan my projects folder
    Then I am stopped with "Set your projects folder first."

  Scenario: Scanning needs the desktop app
    Given I am signed in as "You"
    And my projects folder is "C:\Sites"
    When I scan my projects folder in the browser
    Then I am told this needs the desktop app
