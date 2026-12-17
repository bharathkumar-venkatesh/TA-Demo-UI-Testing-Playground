# UI Testing Playground Automation

Automated UI tests for [uitestingplayground.com](https://uitestingplayground.com), a website that collects the situations that most often make UI tests unreliable: changing ids, slow pages, hidden elements, nested frames, shadow DOM and more.

The same 60 test cases are built twice, with two popular toolsets:

| Framework | Language | Browser library | Folder |
| --- | --- | --- | --- |
| Playwright Test | TypeScript | Playwright | [playwright-typescript](playwright-typescript) |
| Robot Framework | Python | SeleniumLibrary | [robot-framework-python](robot-framework-python) |

## Highlights

- **Full coverage**: all 29 scenarios of the website, plus the Home page.
- **Page Object Model**: one page object per page. Tests contain no locators.
- **Logged steps**: every step is described in plain English in the code, the console and the HTML report.
- **No fixed waits**: tests wait for a condition, never for a fixed time.
- **Parallel runs**: every test or suite is independent of the others.
- **Evidence on failure**: failed tests save a screenshot. Playwright also saves a trace.

## Project Structure

```text
playwright-typescript/
  fixtures/        Gives every test its page objects
  pages/           Page objects
  test-data/       Expected scenarios and the file to upload
  tests/           Test cases
  utils/           Step logger

robot-framework-python/
  pages/           Page objects, written as Python keyword libraries
  resources/       Browser setup and step logger
  test_data/       Expected scenarios and the file to upload
  tests/           Test cases
```

## Playwright With TypeScript

Requires [Node.js](https://nodejs.org) 20 or later.

```shell
cd playwright-typescript
npm ci
npx playwright install chromium
npm test
```

| Command | Purpose |
| --- | --- |
| `npm test` | Run all tests |
| `npm run test:headed` | Run all tests in a visible browser |
| `npx playwright test tests/alerts.spec.ts` | Run one file |
| `npm run report` | Open the HTML report |
| `npm run typecheck` | Check the types |

A test reads like this:

```ts
test('Primary Button Should Be Found By Its Class', async ({ classAttributePage }) => {
  await step('Open the Class Attribute page', () => classAttributePage.open());

  const alertMessage = await step('Click the blue primary button and accept the alert', () =>
    classAttributePage.clickPrimaryButtonAndAcceptAlert());

  await step('Verify the alert message', () => expect(alertMessage).toBe('Primary button pressed'));
});
```

## Robot Framework With Python

Requires [Python](https://www.python.org) 3.10 or later and Google Chrome. Selenium downloads the matching driver by itself.

```shell
cd robot-framework-python
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
pabot --processes 4 --argumentfile robot.args tests
```

On macOS and Linux, activate the environment with `source .venv/bin/activate`.

| Command | Purpose |
| --- | --- |
| `pabot --processes 4 --argumentfile robot.args tests` | Run all suites in parallel |
| `robot --argumentfile robot.args tests` | Run all suites one by one, with live step logs |
| `robot --argumentfile robot.args --variable HEADLESS:False tests` | Run in a visible browser |
| `robot --argumentfile robot.args tests/alerts.robot` | Run one suite |

The report is saved as `results/report.html`.

A test reads like this:

```robotframework
Primary Button Should Be Found By Its Class
    Log Step    Open the Class Attribute page
    Open Page

    Log Step    Click the blue primary button
    Click Primary Button

    Log Step    Accept the alert and verify its message
    ${message}    Accept Primary Button Alert
    Should Be Equal    ${message}    Primary button pressed
```

## Scenario Coverage

| Scenario | What is verified |
| --- | --- |
| Home | All scenario links and the Resources page |
| Dynamic ID | A button is found although its id changes |
| Class Attribute | A button is found by one of many classes |
| Hidden Layers | A covered button cannot be clicked twice |
| Load Delay | The test waits for a slow page |
| AJAX Data | The test waits for data from the server |
| Client Side Delay | The test waits for data calculated in the browser |
| Click | A button accepts mouse clicks and ignores DOM clicks |
| Text Input | Typed text renames a button |
| Scrollbars | A button is scrolled into view and clicked |
| Dynamic Table | A cell is read although rows and columns move |
| Verify Text | Text is found despite extra whitespace |
| Progress Bar | The bar is stopped close to 75% |
| Visibility | Seven ways of hiding a button are detected |
| Sample App | Login, logout and three invalid logins |
| Mouse Over | Links that are replaced on hover count every click |
| Non-Breaking Space | A button is found only with the correct space character |
| Overlapped Element | Text is entered into a partly covered input |
| Shadow DOM | A generated GUID is copied to the clipboard |
| Alerts | Alert, confirm and prompt, both accepted and dismissed |
| File Upload | Upload with the Browse button and with drag and drop |
| Animated Button | A moving button is clicked after it stops |
| Disabled Input | Text is entered once the input is enabled |
| Auto Wait | Five element types are used once they are ready |
| Frames | Buttons are clicked in an outer and an inner frame |
| Geo Location | Location access is allowed and denied |
| Clear Input | Nine types of input are cleared |
| Scroll to Click | Buttons are reached by scrolling and hovering |
| CSS Selectors | Id, class, attribute, sibling, position and shadow DOM |
| Select | Single and multiple choices by text, value and pattern |

## Good To Know

- The tests run in Chromium (Playwright) and Google Chrome (Robot Framework).
- The tests use HTTPS because browsers allow clipboard and location access only on secure pages. The certificate of the website is not trusted by browsers, so the tests ignore certificate errors.
- To test another copy of the website, set the `BASE_URL` environment variable for Playwright or pass `--variable BASE_URL:<address>` to Robot Framework.
