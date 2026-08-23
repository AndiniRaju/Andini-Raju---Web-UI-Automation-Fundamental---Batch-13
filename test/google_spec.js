const { Builder, By, until } = require("selenium-webdriver");

describe("Automation User Management", function () {
    this.timeout(60000);

    it("Should login and add user qiano 10", async function () {
        const driver = await new Builder().forBrowser("chrome").build();

        try {
            await driver.get("https://belajar-bareng.onrender.com/");

            // LOGIN
            await driver.findElement(By.css('[data-testid="username-input"]')).sendKeys("admin")
            await driver.findElement(By.css('[data-testid="password-input"]')).sendKeys("admin")
            await driver.findElement(By.css('[data-testid="login-button"]')).click()

            await driver.wait(until.titleIs("User Management"), 15000);
            console.log("Login Berhasil")

            // KLIK ADD USER
            await driver.sleep(2000)
            let buttons = await driver.findElements(By.css("button"));
            await buttons[0].click()
            console.log("Klik Add User")

            // ISI FORM ADD USER
            await driver.wait(until.elementLocated(By.css('input[placeholder="Username"]')), 10000).sendKeys("qiano")
            await driver.findElement(By.css('input[placeholder="Age"]')).sendKeys("10")
            console.log("Isi Form: qiano, 10")

            // KLIK SUBMIT TOMBOL PERTAMA DI FORM
            let formButtons = await driver.findElements(By.css("form button"));
            await formButtons[0].click()
            console.log("Klik Submit")

            //JEDA 3 DETIK
            await driver.sleep(3000) // UNTUK JEDA BIAR GA CEPET ERRORNYA
            console.log("✅ Test Selesai: Proses Add User qiano sudah dijalankan")

        } finally {
            await driver.quit();
        }
    });
});