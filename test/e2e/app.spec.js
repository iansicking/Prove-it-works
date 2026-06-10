import express from "express";
import { expect } from "chai";
import path from "path";
import { chromium } from "playwright";

const app = express();
app.use(express.static(path.join(process.cwd(), "dist")));
app.use(express.static(path.join(process.cwd(), "public")));

const url = "http://localhost:3000";

describe("End to End Tests", function ()
{
    this.timeout(10000);

    let httpServer = null;
    let browser = null;
    let page = null;

    before(async () =>
    {
        httpServer = app.listen(3000);
        browser = await chromium.launch();
    });

    beforeEach(async () =>
    {
        page = await browser.newPage();
        await page.goto(url);
    });

    afterEach(async () =>
    {
        await page.close();
    });

    after(async () =>
    {
        await browser.close();
        httpServer.close();
    });

    // This is where your code is going to go
    it("should contain a <h1> element for the page title", async () =>
    {
        await page.waitForSelector("h1", { timeout: 2000 });
        const header = await page.locator("h1").textContent();
        expect(header).to.not.be.null;
        expect(header.trim()).to.equal("Mortgage Calculator");
    });

    it("should contain a <button> element", async () =>
    {
        await page.waitForSelector("button", { timeout: 2000 });
        const button = await page.locator("button").textContent();
        expect(button).to.not.be.null;
        expect(button.trim()).to.equal("Calculate");
    });

    it("should contain a <select> and <option> elements", async () =>
    {
        await page.waitForSelector("select", { timeout: 2000 });
        await page.waitForSelector("option", { state: 'attached', timeout: 2000 });
        const select = page.locator("select");
        const option1 = await page.locator("option[value='12']").textContent();
        const option2 = await page.locator("option[value='4']").textContent();
        expect(select).to.not.be.null;
        expect(option1).to.not.be.null;
        expect(option2).to.not.be.null;
        expect(option1.trim()).to.equal("Monthly");
        expect(option2.trim()).to.equal("Quarterly");
    });

    it("should contain a principal <input> field", async () =>
    {
        await page.waitForSelector("input", { timeout: 2000 });
        const principal = page.locator("input[name='principal']");
        const count = await principal.count();
        expect(count).to.equal(1);
    });

    it("should contain an interest rate <input> field", async () =>
    {
        await page.waitForSelector("input", { timeout: 2000 });
        const interest = page.locator("input[name='interestRate']");
        const count = await interest.count();
        expect(count).to.equal(1);
    });

    it("should contain a loan term <input> field", async () =>
    {
        await page.waitForSelector("input", { timeout: 2000 });
        const term = page.locator("input[name='loanTerm']");
        const count = await term.count();
        expect(count).to.equal(1);
    });

    it("should contain a <p> element to display output", async () =>
    {
        await page.waitForSelector("p", { state: "attached", timeout: 2000 });
        const output = page.locator("p[id='output']");
        const count = await output.count();
        expect(count).to.equal(1);
    });

    it("should correctly calculate mortgage", async () =>
    {
        await page.fill("input[name=principal]", "300000");
        await page.fill("input[name=interestRate]", "3.75");
        await page.fill("input[name=loanTerm]", "30");
        await page.selectOption("select[name=period]", "12");
        await page.click("button#calculate");
        await page.waitForSelector("#output", { timeout: 4000 });
        const outputText = await page.locator("#output").textContent();
        expect(outputText.trim()).to.equal("$1389.35");
    }).timeout(6500);
});