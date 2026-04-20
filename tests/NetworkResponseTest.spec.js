const {test, expect, request} = require ("@playwright/test") //Add request to work with APIs


test.beforeAll("Execute this once before any tests (Making sure landing page loads", async ()=>{
        const APIcontext = await request.newContext()
        const loginresponse = await APIcontext.post("https://cpraedcourse.com/",);// Making a new get call to the url
        // ok returns status code 200,201 if successfull
        expect(loginresponse.ok()).toBeTruthy();      
;
})

test('Verifying essential UI details on the Landing Page', async({browser}) =>{
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://cpraedcourse.com/");

    //Checking banner Main visibility
    const navbar = page.locator(".navbar")
    await expect(navbar).toBeVisible() // Navbar 
    const prombanner = page.locator(".home-v2-banner")
    await expect(prombanner.nth(1)).toBeVisible() //Main Promotional Banner

    // Check that 9 courses are available on the landing page. 
    const courses = page.locator(".home-v2-courses-list .course-list");
    await expect(courses).toHaveCount(9);
    // Check that initially 6 courses are visible
    for (let i=0; i<6; i++){
        await expect(courses.nth(i)).toBeVisible();
    }

    // Check visibility of View All Courses button
    const viewAllbtn = page.locator("#loadallcourses")
    await expect(viewAllbtn).toBeVisible();

    // Check visibility of Brands section
    const brands = page.locator(".brands-section-v2");
    await expect(brands).toBeVisible();
    await expect(page.locator(".brands-section-v2 h2").first()).toHaveText("Trusted By 35,000+ Businesses & Brands ");
    await expect(page.locator(".draggable")).toBeVisible();

    // Check visibility of Leading Provider section
    const leadprov = page.locator(".leading-provider-v2-sevtion");
    await expect(leadprov).toBeVisible();
    await expect(page.locator(".leading-provider-v2-sevtion h2")).toHaveText("Leading Provider for Online CPR Certification");

    // Check visibility of CPR Certification section
    const cprCert = page.locator(".cpr_certification_wallet_card");
    await expect(cprCert).toBeVisible();
    await expect(page.locator(".cpr_certification_wallet_card h2").first()).toHaveText("CPR Certification Wallet Card");
    await expect(page.locator(".cpr_certification_wallet_card .img-left")).toBeVisible();
    await expect(page.locator(".cpr_certification_wallet_card .img-right")).toBeVisible();

    // Check visibility of group team section
    const groupTeam = page.locator(".groups_team_section .show-view");
    await expect(groupTeam).toBeVisible();
    await expect(page.locator(".groups_team_section h2").first()).toHaveText("Groups, Teams and Business Discounts");

    // Check visibility of search approval section
    const searchAppr = page.locator(".search-approval-section");
    await expect(searchAppr).toBeVisible();
    await expect(page.locator(".search-approval-section h2").first()).toHaveText("Our training is approved by 100+ boards");

    // Check visibility of Why choose CPRAEDCourse section
    const whyChoose = page.locator(".choose-course-section.show-view");
    await expect(whyChoose).toBeVisible();
    await expect(page.locator(".choose-course-section.show-view h2")).toHaveText("Why choose CPRAEDCourse?");

    // Check visibility of video training section
    const videoTrain = page.locator(".video-training-section");
    await expect(videoTrain).toBeVisible();
    await expect(page.locator(".video-training-section h2")).toHaveText("Learn better with video training");

    // Official Continuing Education section
    const continuigEdu = page.locator(".official_continuing-section .container");
    await expect(continuigEdu).toBeVisible();
    await expect(page.locator(".official_continuing-section .container h2")).toHaveText("Official Continuing Education Credits Available");
    
    // Check visibility of money back guarantee sections
    const moneyback_two = page.locator(".money-back-guarantee-section").first();
    await expect(moneyback_two).toBeVisible();
    await expect(page.locator(".money-back-guarantee-section h2").first()).toHaveText("Certified over 1,000,000 students");

    const moneyback_one = page.locator(".money-back-guarantee-section").nth(1);
    await expect(moneyback_one).toBeVisible();
    await expect(page.locator(".money-back-guarantee-section h2").nth(1)).toHaveText("Start training & pay when you pass");

    // Check visibility of industry main flex section
    await expect(page.locator(".industry-main-flex h2")).toHaveText("We offer online CPR certification for everyone");
    const industryflex = page.locator(".industry-main-flex");
    await expect(industryflex).toBeVisible();


    // Check visibility of Google review section 
    await expect(page.locator(".google-review-v2-sevtion")).toBeVisible();

    // Check visibility of page footer 
    await expect(page.locator(".custom-footer-v2")).toBeVisible();

    // Check visibility of faq section
    await expect(page.locator(".faq-section h2")).toHaveText("Frequently Asked Questions");
    const faq = page.locator(".faq-section");
    await expect(faq).toBeVisible();

});

test.only('Validate all course cards structure and visibility', async ({ browser }) => {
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
    await page.locator("#first_name").fill("Nate");
    await page.locator("#last_name").fill("Butler");
    await page.locator("#phone_number").fill("2435667777");
    await page.locator("#email_address").fill("martinwalterampah@gmail.com");
    await page.locator("#username").fill("NateButlter");
    await page.locator("#password").fill("NateButlter321#");
    await page.locator("#password_confirmation").fill("NateButlter321#");  
    await page.locator("#express-register-btn").click();  

  });


