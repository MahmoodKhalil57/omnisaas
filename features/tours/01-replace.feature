@tour
Feature: Swap a photo on your site
  A new version of a photo goes live as soon as it is uploaded, and the history shows who changed what.

  Scenario: The tour
    Given I am signed in as "You"
    And I open my home page
    Then the tour points at "GitHub" and says "Connect GitHub first"
      """
      OmniSaaS changes your sites through GitHub. Connect it once and approve the code it shows.
      """
    And the tour points at "Projects" and says "Every site you own"
      """
      Golden Sea and OmniSaaS are connected through their GitHub repositories.
      """
    And the tour points at "Recently replaced" and says "Who changed what"
      """
      Golden Sea's login photo was swapped for a warmer one. It went live as soon as it was saved.
      """
    And the tour points at "Replace a file" and says "Your turn"
      """
      Pick a file on any site and upload the new version. A photo can only be replaced by a photo.
      """
