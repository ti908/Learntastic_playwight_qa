import { test, expect, request, type Locator, type Page } from '@playwright/test';//Add request to work with APIs
import { POManager } from '../pageobjects_ts/POManager';

test.beforeAll("Making sure landing page loads successfully", async ()=>{
        const APIcontext = await request.newContext()
        const loginresponse = await APIcontext.post("https://cpraedcourse.com/",);// Making a new get call to the url
        
        // ok returns status code 200,201 if page loads successfully
        expect(loginresponse.ok()).toBeTruthy();      
;
})

test('Verifying essential UI details on the Landing Page', async({browser}) =>{
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://cpraedcourse.com/");

    const poManager = new POManager(page)
    const homePage = poManager.getHomePage()

    homePage.CheckBannerVisibilty()
    homePage.CourseVisibilityCheck()
    homePage.ViewAllBtnVisibility()
    homePage.BrandsVisibility()
    homePage.LeadProviderVisibility()
    homePage.groupTeamVisibility()
    homePage.searchApprVisibility()
    homePage.CPRAEDCourseVisibility()
    homePage.videoTrainVisibility()
    homePage.EducationVisibility()
    homePage.moneyBackVisibility()
    homePage.industryMainFlexVisibility()
    homePage.googleReviewVisibility()
    homePage.FAQVisibility
    homePage.pageFooterVisibility
});

test('Validate Structure & Elements of available course cards', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://cpraedcourse.com/");

    //Checking the title of the course section
    await expect(page.locator(".home-v2-courses h2")).toHaveText("Our Nationally-Accepted Courses");

    const courses = page.locator('.home-v2-courses-list .course-list');

    // Ensure exactly 6 courses exist
    await expect(courses).toHaveCount(9);

    const totalCourses = await courses.count();

    for (let i = 0; i < 6; i++) { // 6 is the number of course visible

        const course = courses.nth(i);

        // Banner image inside <a>
        const bannerLink = course.locator('a img');
        await expect(bannerLink).toBeVisible();
        await expect(bannerLink).toHaveAttribute('src');
        
        // Valid section with CEU + Valid
        const validSection = course.locator('.valid-section');
        await expect(validSection).toBeVisible();
        await expect(validSection.locator('.ceu')).toBeVisible();
        await expect(validSection.locator('.valid')).toBeVisible();

        // Course title inside <a> > <h3>
        const title = course.locator('a h3');
        await expect(title).toBeVisible();
        await expect(title).not.toHaveText(''); // Ensure not empty

        // Course description
        const description = course.locator('.course-content-dt.show-view');
        await expect(description).toBeVisible();

        // Course price
        const price = course.locator('.price-box');
        await expect(price).toBeVisible();
        await expect(price).not.toHaveText('');

        // Select Course button
        const selectBtn = course.locator('a.course-link');
        await expect(selectBtn).toBeVisible();
        await expect(selectBtn).toHaveAttribute('href');

  }
});

test('Course Selection and Registration Flow (Healthcare Provider)', async({browser}) =>{
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://cpraedcourse.com/");

    const poManager = new POManager(page)
    const homePage = poManager.getHomePage()

    const courses = page.locator('.home-v2-courses-list .course-list');

    const course = courses.nth(1);

    const selectBtn = course.locator('a.course-link');
    await expect(selectBtn).toBeVisible();
    await selectBtn.click();

    // Course credit Banner
    await expect(page.locator(".dt-overviwe-table")).toBeVisible() 

    // Click the Start Course button
    await page.locator(".elementor-button-text").filter({hasText: 'Start Course Now'}).isVisible()
    await page.locator(".elementor-button-text").filter({hasText: 'Start Course Now'}).click()

    // Click the Health Care provider option
    await page.locator(".button-primary").filter({hasText: 'Yes, I’m a healthcare provider'}).isVisible()
    await page.locator(".button-primary").filter({hasText: 'Yes, I’m a healthcare provider'}).click()

    // Verifying user landed on Quiz title page
    await page.locator("#quiz-title").isVisible()
    await expect(page.locator("#quiz-title")).toHaveText("Complete your Healthcare Provider CPR quiz")

    // Verifying question tracker
    await page.locator("#question-tracker").first().isVisible();
    await expect(page.locator("#question-tracker").first()).toHaveText("Question 5 of 21");
    await page.locator("#progress-bar").first().isVisible();

    // Q1
    await page.locator("#option-profession-154").click();
    // Q2
    await page.locator("#option109-437").click();
    // Q3
    await page.locator("#option110-443").click();
    // Q4
    await page.locator("#option111-446").click();

    // Click next button
    await page.locator("#next-btn").click();
    // Quiz completion warning shows
    await page.locator("#info-modal-heading").isVisible();
    await page.locator(".py-3").filter({hasText: 'Continue Quiz'}).click()

    // Q5
    await page.locator("#option112-450").click();

    // Click next button
    await page.locator("#next-btn").click();

    // Progress tracker visibility
    await expect(page.locator("#question-tracker").first()).toHaveText("Question 9 of 21");

    // Q6
    await page.locator("#option113-455").click();
    // Q7
    await page.locator("#option114-459").click();
    // Q8
    await page.locator("#option115-463").click();
    // Q9
    await page.locator("#option116-465").click();
    // Click next button
    await page.locator("#next-btn").click();

    // Progress tracker visibility
    await expect(page.locator("#question-tracker").first()).toHaveText("Question 13 of 21");
    // Q10
    await page.locator("#option117-472").click();
    // Q11
    await page.locator("#option118-473").click();
    // Q12
    await page.locator("#option125-504").click();
    // Q13
    await page.locator("#option126-507").click();
    // Click next button
    await page.locator("#next-btn").click();

    await expect(page.locator(".text-default-neutral-80").first()).toHaveText("Start now for a Nationally-Accepted, 2 year certification");

    //Filling out Registeration form (The below details should be changed for new registrations)
    await page.locator("#first_name").fill("Franc");
    await page.locator("#last_name").fill("Justin");
    await page.locator("#phone_number").fill("2435667778");
    await page.locator("#email_address").fill("test@gmail.com");
    await page.locator("#username").fill("FrancJustin");
    await page.locator("#password").fill("FrancJustin321#");
    await page.locator("#password_confirmation").fill("FrancJustin321#");  
    await page.locator("#express-register-btn").click();  

  });


