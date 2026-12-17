import { expect, step, test } from '../fixtures/test-fixtures';

const validPassword = 'pwd';

const invalidLogins = [
  { title: 'Login Should Fail With A Wrong Password', userName: 'TestUser', password: 'wrong' },
  { title: 'Login Should Fail Without A User Name', userName: '', password: validPassword },
  { title: 'Login Should Fail Without A Password', userName: 'TestUser', password: '' },
];

test.describe('Sample App', () => {
  test.beforeEach(async ({ sampleAppPage }) => {
    await step('Open the Sample App page', () => sampleAppPage.open());
  });

  test('User Should Be Able To Log In And Log Out', async ({ sampleAppPage }) => {
    await step('Log in with a valid user name and password', () =>
      sampleAppPage.logIn('TestUser', validPassword));

    await step('Verify that the welcome message is displayed', () =>
      expect(sampleAppPage.status).toHaveText('Welcome, TestUser!'));

    await step('Click the Log Out button', () => sampleAppPage.logOut());

    await step('Verify that the user is logged out', () =>
      expect(sampleAppPage.status).toHaveText('User logged out.'));
  });

  for (const { title, userName, password } of invalidLogins) {
    test(title, async ({ sampleAppPage }) => {
      await step(`Log in with user name "${userName}" and password "${password}"`, () =>
        sampleAppPage.logIn(userName, password));

      await step('Verify that the error message is displayed', () =>
        expect(sampleAppPage.status).toHaveText('Invalid username/password'));
    });
  }
});
