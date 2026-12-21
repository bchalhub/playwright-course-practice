const { test, expect } = require('@playwright/test');

test.only('should verify the first product after successful login', async ({page}) => {
    // entrando na página e confirmando o título:
    await page.goto('https://rahulshettyacademy.com/client/');
    console.log(await page.title());
    await expect(page).toHaveTitle("Let's Shop");
    
    // localizadores:
    const userEmail = page.locator('#userEmail');
    const userPassword = page.locator('#userPassword');
    const login = page.locator('#login');
    const products = page.locator('.card-body b');

    // preenchendo as informações e click no login:
    await userEmail.fill('[REDACTED_EMAIL]');
    await userPassword.fill('[REDACTED_PASSWORD]');
    await login.click();

    // mostra todos os títulos dos produtos em uma lista:
    await page.waitForLoadState('networkidle'); // necessário para esperar o carregamento completo da página
    const titles = await products.allTextContents();
    console.log(titles);

    // alternativa caso o .waitForLoadState('networkidle') não funcione:
    // await products.last().waitFor(); // vai carregar os elementos corretamente antes do teste

    // mostra qual o título do primeiro produto:
    console.log(await products.first().textContent());
    // confirma o título do primeiro produto:
    await expect(products.first()).toContainText('ADIDAS ORIGINAL');
});