Feature: Replacing a file on a website
  You upload a new version of a photo or file on a site.
  OmniSaaS commits it to the project's repository on this computer and pushes it, so it goes live.
  The old version stays in the project's GitHub history, so OmniSaaS keeps no copies of its own.

  Background:
    Given I am signed in as "You"
    And OmniSaaS runs on my computer

  Scenario: A replacement is committed and goes live
    When I replace "public/backgrounds/lighthouse.jpg" in "Golden Sea" with the photo "storm.jpg" noting "Darker sky"
    Then "public/backgrounds/lighthouse.jpg" was committed to "C:\Demo\goldensea" as "Replace public/backgrounds/lighthouse.jpg: Darker sky"
    And "public/backgrounds/lighthouse.jpg" on "Golden Sea" now shows "storm.jpg"
    And the replacement "public/backgrounds/lighthouse.jpg" has what changed "Darker sky"
    And the replacement "public/backgrounds/lighthouse.jpg" has made by "You"

  Scenario: The same file in another project is separate
    When I replace "public/backgrounds/lighthouse.jpg" in "OmniSaaS" with the photo "storm.jpg"
    Then "public/backgrounds/lighthouse.jpg" was committed to "C:\Demo\omnisaas" as "Replace public/backgrounds/lighthouse.jpg"
    And "public/backgrounds/lighthouse.jpg" in "Golden Sea" is still the original

  Scenario: A photo is replaced only by a photo
    When I replace "public/backgrounds/lighthouse.jpg" in "Golden Sea" with the file "menu.pdf"
    Then I am stopped with "public/backgrounds/lighthouse.jpg is an image, so its replacement must be one too."
    And "public/backgrounds/lighthouse.jpg" in "Golden Sea" is still the original

  Scenario: A project has to be found on this computer first
    Given the project "Golden Sea" has its folder on this computer set to ""
    When I replace "public/backgrounds/lighthouse.jpg" in "Golden Sea" with the photo "storm.jpg"
    Then I am stopped with "Scan your projects folder first, so OmniSaaS knows where Golden Sea lives on this computer."

  Scenario: A failed push leaves the live file alone
    Given pushing to GitHub fails with "Committed 1a2b3c4 but couldn't push it to GitHub: rejected"
    When I replace "public/backgrounds/lighthouse.jpg" in "Golden Sea" with the photo "storm.jpg"
    Then I am stopped with "Committed 1a2b3c4 but couldn't push it to GitHub: rejected"
    And "public/backgrounds/lighthouse.jpg" in "Golden Sea" is still the original

  Scenario: A replacement can't be edited afterwards
    Given I replace "public/backgrounds/lighthouse.jpg" in "Golden Sea" with the photo "storm.jpg"
    When I change the note of "public/backgrounds/lighthouse.jpg" in "Golden Sea" to "Even darker"
    Then I am not allowed

  Scenario: Replacing a file needs the computer
    Given OmniSaaS can't reach this computer
    When I replace "public/backgrounds/lighthouse.jpg" in "Golden Sea" with the photo "storm.jpg"
    Then I am stopped with "Replacing a file works in the desktop app."
