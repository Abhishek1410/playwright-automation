import {test as Base} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage'; 

type Fixtures = {
  loginPage: LoginPage;
};

export const test = Base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
});

export { expect } from '@playwright/test';