import {test} from '../fixtures/testFixtures';
import { users } from '../test-data/users';

test.describe('Login Tests', () => {
  test('Valid user should login successfully', async ({ loginPage }) => {
    await loginPage.openLoginPage();
    await loginPage.login(
      users.validUser.username,
      users.validUser.password
    );
    await loginPage.verifyLoginSuccess();
  });

  test('Invalid user should see error message', async ({ loginPage }) => {
    await loginPage.openLoginPage();
    await loginPage.login(
      users.invalidUser.username,
      users.validUser.password
    );
    await loginPage.verifyLoginFailure();
  });

  test('Logout should work correctly', async ({ loginPage }) => {
    await loginPage.openLoginPage();
    await loginPage.login(
      users.validUser.username,
      users.validUser.password
    );
    //await loginPage.verifyLoginSuccess();
    await loginPage.logout();
    await loginPage.verifyLoginFailure(); // Assuming logout redirects to login page with error message
    });
});