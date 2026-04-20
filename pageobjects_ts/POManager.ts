import { HomePage } from "./HomePage";

import { expect, type Locator, type Page } from '@playwright/test';
export class POManager
{
    page : Page
    homePage : HomePage

    constructor(page: Page)
    {
        this.page = page
        this.homePage = new HomePage(page);
    }

    getHomePage()
    {
        return this.homePage;
    }

}
module.exports = {POManager}