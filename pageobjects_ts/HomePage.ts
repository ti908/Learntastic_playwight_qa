import { expect, type Locator, type Page } from '@playwright/test';

export class HomePage
{
    page: Page
    navbar: Locator
    prombanner: Locator
    courses: Locator
    viewAllbtn: Locator
    brands: Locator
    leadprov: Locator
    cprCert: Locator
    groupTeam: Locator
    searchAppr: Locator
    whyChoose: Locator
    videoTrain: Locator
    continuigEdu: Locator
    moneyback_one: Locator
    moneyback_two: Locator
    industryflex: Locator
    faq: Locator

    constructor(page: Page){
        this.page = page
        this.navbar = page.locator(".navbar");
        this.prombanner = page.locator(".home-v2-banner");
        this.courses = page.locator(".home-v2-courses-list .course-list");
        this.viewAllbtn = page.locator("#loadallcourses")
        this.brands = page.locator(".brands-section-v2");
        this.leadprov = page.locator(".leading-provider-v2-sevtion");
        this.cprCert = page.locator(".cpr_certification_wallet_card");
        this.groupTeam = page.locator(".groups_team_section .show-view");
        this.searchAppr = page.locator(".search-approval-section");
        this.whyChoose = page.locator(".choose-course-section.show-view");
        this.videoTrain = page.locator(".video-training-section");
        this.continuigEdu = page.locator(".official_continuing-section .container");
        this.moneyback_one = page.locator(".money-back-guarantee-section").nth(1);
        this.moneyback_two = page.locator(".money-back-guarantee-section").first();
        this.industryflex = page.locator(".industry-main-flex");
        this.faq = page.locator(".faq-section");
    }

    async CheckBannerVisibilty()
    {
    //Checking Navbar & banner Main visibility
    await expect(this.navbar).toBeVisible() // Navbar 
    await expect(this.prombanner.nth(1)).toBeVisible() //Main Promotional Banner
    }

    async CourseVisibilityCheck()
    {
    // Check that 9 courses are available on the landing page. 
    await expect(this.courses).toHaveCount(9);
    
    // Check that initially 6 courses are visible
    for (let i=0; i<6; i++){
        await expect(this.courses.nth(i)).toBeVisible();
    }
    }

    async ViewAllBtnVisibility()
    {
    // Check visibility of View All Courses button
    await expect(this.viewAllbtn).toBeVisible();
    }

    async BrandsVisibility()
    {
    // Check visibility of Brands section
    await expect(this.brands).toBeVisible();
    await expect(this.page.locator(".brands-section-v2 h2").first()).toHaveText("Trusted By 35,000+ Businesses & Brands ");
    await expect(this.page.locator(".draggable")).toBeVisible();
    }

    async LeadProviderVisibility()
    {
    // Check visibility of Leading Provider section
    await expect(this.leadprov).toBeVisible();
    await expect(this.page.locator(".leading-provider-v2-sevtion h2")).toHaveText("Leading Provider for Online CPR Certification");
    }

    async CPRCertVisibility()
    {
    // Check visibility of CPR Certification section
    await expect(this.cprCert).toBeVisible();
    await expect(this.page.locator(".cpr_certification_wallet_card h2").first()).toHaveText("CPR Certification Wallet Card");
    await expect(this.page.locator(".cpr_certification_wallet_card .img-left")).toBeVisible();
    await expect(this.page.locator(".cpr_certification_wallet_card .img-right")).toBeVisible();
    }

    async groupTeamVisibility()
    {
    // Check visibility of group team section
    await expect(this.groupTeam).toBeVisible();
    await expect(this.page.locator(".groups_team_section h2").first()).toHaveText("Groups, Teams and Business Discounts");
    }

    async searchApprVisibility()
    {
    // Check visibility of search approval section
    await expect(this.searchAppr).toBeVisible();
    await expect(this.page.locator(".search-approval-section h2").first()).toHaveText("Our training is approved by 100+ boards");
    }

    async CPRAEDCourseVisibility()
    {
   // Check visibility of Why choose CPRAEDCourse section
    await expect(this.whyChoose).toBeVisible();
    await expect(this.page.locator(".choose-course-section.show-view h2")).toHaveText("Why choose CPRAEDCourse?");
    }

    async videoTrainVisibility()
    {
    // Check visibility of video training section
    await expect(this.videoTrain).toBeVisible();
    await expect(this.page.locator(".video-training-section h2")).toHaveText("Learn better with video training");
    }

    async EducationVisibility()
    {
     // Official Continuing Education section
    await expect(this.continuigEdu).toBeVisible();
    await expect(this.page.locator(".official_continuing-section .container h2")).toHaveText("Official Continuing Education Credits Available");
    }

    async moneyBackVisibility()
    {
    // Check visibility of money back guarantee sections
    await expect(this.moneyback_two).toBeVisible();
    await expect(this.page.locator(".money-back-guarantee-section h2").first()).toHaveText("Certified over 1,000,000 students");
    await expect(this.moneyback_one).toBeVisible();
    await expect(this.page.locator(".money-back-guarantee-section h2").nth(1)).toHaveText("Start training & pay when you pass");
    }

    async industryMainFlexVisibility()
    {
    // Check visibility of industry main flex section
    await expect(this.industryflex).toBeVisible();
    await expect(this.page.locator(".industry-main-flex h2")).toHaveText("We offer online CPR certification for everyone");
    }

    async googleReviewVisibility()
    {
    // Check visibility of Google review section 
    await expect(this.page.locator(".google-review-v2-sevtion")).toBeVisible();
    }

    async pageFooterVisibility()
    {
    // Check visibility of page footer 
    await expect(this.page.locator(".custom-footer-v2")).toBeVisible();
    }

    async FAQVisibility()
    {
    // Check visibility of faq section
    await expect(this.faq).toBeVisible();
    await expect(this.page.locator(".faq-section h2")).toHaveText("Frequently Asked Questions");

    }
}

module.exports = {HomePage};