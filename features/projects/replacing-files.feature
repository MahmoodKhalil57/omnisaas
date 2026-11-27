Feature: Replacing a file on a website
  Anyone on the team can upload a new version of a photo or file on a site.
  It goes live as soon as it is saved. The old version stays in the project's GitHub history,
  so OmniSaaS keeps no copies of its own.

  Scenario: A replacement goes live straight away
    Given I am signed in as "Omar Nasser"
    When I replace "public/backgrounds/lighthouse.jpg" in "Golden Sea" with the photo "storm.jpg" noting "Darker sky"
    Then "public/backgrounds/lighthouse.jpg" on "Golden Sea" now shows "storm.jpg"
    And the replacement "public/backgrounds/lighthouse.jpg" has what changed "Darker sky"
    And the replacement "public/backgrounds/lighthouse.jpg" has made by "Omar Nasser"

  Scenario: The same file in another project is separate
    Given I am signed in as "Omar Nasser"
    When I replace "public/backgrounds/lighthouse.jpg" in "OmniSaaS" with the photo "storm.jpg"
    Then "public/backgrounds/lighthouse.jpg" on "OmniSaaS" now shows "storm.jpg"
    And "public/backgrounds/lighthouse.jpg" in "Golden Sea" is still the original

  Scenario: A photo is replaced only by a photo
    Given I am signed in as "Omar Nasser"
    When I replace "public/backgrounds/lighthouse.jpg" in "Golden Sea" with the file "menu.pdf"
    Then I am stopped with "public/backgrounds/lighthouse.jpg is an image, so its replacement must be one too."
    And "public/backgrounds/lighthouse.jpg" in "Golden Sea" is still the original

  Scenario: Owners are told when someone else replaces a file
    Given I am signed in as "Omar Nasser"
    When I replace "public/backgrounds/lighthouse.jpg" in "Golden Sea" with the photo "storm.jpg"
    Then "Layla Haddad" is told "Omar Nasser replaced a file on Golden Sea"

  Scenario: An owner's own replacement doesn't notify them
    Given I am signed in as "Layla Haddad"
    When I replace "public/backgrounds/lighthouse.jpg" in "OmniSaaS" with the photo "storm.jpg"
    Then "Layla Haddad" is not told "Layla Haddad replaced a file on OmniSaaS"

  Scenario: A replacement can't be edited afterwards
    Given I am signed in as "Omar Nasser"
    And I replace "public/backgrounds/lighthouse.jpg" in "Golden Sea" with the photo "storm.jpg"
    When I change the note of "public/backgrounds/lighthouse.jpg" in "Golden Sea" to "Even darker"
    Then I am not allowed

  Scenario: Earlier replacements are kept as history
    Given I am signed in as "Layla Haddad"
    Then "public/backgrounds/waves.jpg" on "Golden Sea" now shows "seaport.jpg"
    And the replacement "public/backgrounds/waves.jpg" has what changed "Warmer login photo"
