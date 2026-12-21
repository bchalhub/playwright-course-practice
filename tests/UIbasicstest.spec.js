const { test, expect } = require('@playwright/test');


// Iniciaizando usando a fixture browser:
test('Browser Context-Validating Error login', async ({ browser })=>
{ 
    const context = await browser.newContext(); // abre o browser desejado
    const page = await context.newPage();   // abre uma nova página no browser
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    console.log(await page.title());
    await expect(page).toHaveTitle('LoginPage Practise | Rahul Shetty Academy')
    // css
    const userName = page.locator('#username'); 
    const signIn = page.locator('#signInBtn');
    const password = page.locator("[type='password']");
    const cardTitles = page.locator('.card-body a');
    // await page.locator('#username').fill('rahulshettyacademy'); -> o localizador de torna uma const 
    await userName.fill('rahulshettyacademy');
    await password.fill('Learning'); // senha correta: Learning@830$3mK2
    await signIn.click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(await page.locator("[style*='block']")).toContainText('Incorrect username/password.');

    // para apagar a senha:
    await password.fill('');
    await password.fill('Learning@830$3mK2');
    await signIn.click();
    // mostra o elemento da página que abriu. Como a classe tem vários elementos o .first mostra o primeiro
    console.log(await cardTitles.first().textContent()); 
    await expect(cardTitles.first()).toContainText('iphone X');
    // aqui é outra opção usando .nth(), dentro do parenteses você coloca a posição do elemento, 0, 1, 2... 
    // no exemplo abaixo está mostrando o segundo elemento
    console.log(await cardTitles.nth(1).textContent());
    // aqui usando o .allTextContents vai exibir todos os elementos da classe, retorna uma lista
    // esse comando sozinho irá retornar uma lista vazia devido o carregamento da página
    const allTitles = await cardTitles.allTextContents();
    console.log(allTitles);
})

// Iniciaizando usando a fixture page:
test('Page Playwright test', async ({ page })=>
{
        await page.goto('https://google.com');
        // get title - assertion
        console.log(await page.title()); // console.log é o print em js. Imprime informações no terminal
        await expect(page).toHaveTitle('Google'); // verifica se uma condição é verdadeira e faz o teste passar ou falhar

})