 # Playwright #

_mszajt E2E testing framework_

_**Playwright documentation**_
* https://playwright.dev/docs/intro

_**Playwright API y configs**_
* https://playwright.dev/docs/api/class-playwright
* https://playwright.dev/docs/api/class-testconfig

_**Installation**_
* Make sure you have node/npm installed in your system, Playwright supports only Node maintained versions.
* Once you cloned the repo, run `npm i`, and that will install all needed dependencies. It's recommended to run this command frequently to avoid issues with missing libraries.

_**Running you first test**_
* Move to the the project's path and run the following command **`npm test name_of_your_test.spec.js`**

_**Folder structure**_
* **`fixtures/`** In this path you'll find __custom fixtures that we built in order to set repeatitive behaviors such as prepare a browser with an already logged user or start a browser from scratch without having a session initiated__. Every new page object should be added here, but remember to add it in the right fixture (GUI or API). 
* **`page_objects/`** In this path you'll find __page objects that model the UI__. Every new page object should be added here. Consider to keep them smaller as possible and never repeat locators. Every new page object should be added here in the right folder > (login pages in login folder)
* **`tests/`** In this path you'll find __tests__. Every new tests should be added here in the right folder > (login tests in login folder). Please, take into account that all our tests should include **`.spec.js`** as a mandatory suffix, otherwise they are gonna have strange behaviors.
* **`utils/`** In this path you'll find __utilities__. those utils are intended to solve general stuffs such as baseURL obtention or contain API manager connectors for common actions such as login

_**Definition of automatable**_
* https://doc.clickup.com/3048256/p/h/2x0u0-11285/b05a6ed095d30f9

_**Best practices**_
* https://doc.clickup.com/3048256/p/h/2x0u0-11305/e3c236d5d648d56