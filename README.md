# Playwright + Cucumber BDD (POM) Login Test

This project demonstrates a Playwright + Cucumber (BDD) test suite using the Page Object Model for a login assessment.

Getting started

1. Install dependencies

```bash
npm install
```

2. Install Playwright browsers

```bash
npm run install-browsers
```

3. Run tests

```bash
npm test
```

What is included

- `features/login.feature`: Gherkin scenarios for login
- `src/pages/LoginPage.js`: Page Object Model for the login page
- `features/steps/login.steps.js`: Step definitions that use the POM
- `features/support/hooks.js`: Cucumber hooks to start/stop Playwright

Test target

This example uses https://the-internet.herokuapp.com/login with credentials:

- username: `tomsmith`
- password: `SuperSecretPassword!`

Next steps

- Initialize a git repo and push to GitHub.
- Expand POM and add more assertions and test data.
