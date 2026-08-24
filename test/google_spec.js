const { Builder, By, until } = require("selenium-webdriver");
const assert = require("assert");
const fs = require("fs");

describe("Automation User Management", function () {
    this.timeout(60000);
    let driver;

    before(async function () {
        driver = await new Builder().forBrowser("chrome").build();
        
        // LOGIN DILAKUIN 1 KALI DI AWAL BUAT EFISIENSI
        await driver.get("https://belajar-bareng.onrender.com/");
        await driver.findElement(By.css('[data-testid="username-input"]')).sendKeys("admin");
        await driver.findElement(By.css('[data-testid="password-input"]')).sendKeys("admin");
        await driver.findElement(By.css('[data-testid="login-button"]')).click();
        await driver.wait(until.titleIs("User Management"), 15000);
    });

    after(async function () {
        await driver.quit();
    });

    // 1. TEST CASE LOGIN TERPISAH ✅
    it("Should login successfully", async function () {
        const title = await driver.getTitle();
        assert.strictEqual(title, "User Management");
    });

    // 2. TEST CASE ADD USER TERPISAH ✅
    it("Should add user qiano 10", async function () {
        await driver.wait(until.elementLocated(By.xpath("//button[contains(text(),'Add')]")), 5000);
        await driver.findElement(By.xpath("//button[contains(text(),'Add')]")).click();

        await driver.wait(until.elementLocated(By.css('input[placeholder*="Username"]')), 10000);
        await driver.findElement(By.css('input[placeholder*="Username"]')).clear();
        await driver.findElement(By.css('input[placeholder*="Username"]')).sendKeys("qiano");
        
        await driver.findElement(By.css('input[placeholder*="Age"]')).clear();
        await driver.findElement(By.css('input[placeholder*="Age"]')).sendKeys("10");

        let submitBtn = await driver.findElement(By.css('form button[type="submit"]'));
        await submitBtn.click();

        await driver.sleep(5000);

        let pageSource = await driver.getPageSource();
        let isUserExist = pageSource.includes("qiano");
        
        if(!isUserExist){
            let screenshot = await driver.takeScreenshot();
            fs.writeFileSync("error.png", screenshot, "base64");
            assert.fail("User qiano tidak ditemukan di tabel. Cek error.png");
        }
        assert.strictEqual(isUserExist, true);
    });
});