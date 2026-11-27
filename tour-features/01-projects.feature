@tour
Feature: Your projects in one place
  OmniSaaS reads your projects folder and shows each website's files, interface text, Gherkin tests and tours.

  Scenario: The tour
    Given I am signed in as "You"
    And I open my home page
    Then the tour points at "GitHub" and says "Connect GitHub first"
      """
      OmniSaaS works with your sites through GitHub. Connect it once and approve the code it shows.
      """
    And the tour points at "Projects" and says "Every site you own"
      """
      Each website in your projects folder shows up here, linked to its GitHub repository.
      """
    And the tour points at "Scan projects folder" and says "Bring in what changed"
      """
      Scan again whenever you add a project or edit its files, text or tests on this computer.
      """
