require('dotenv').config();
const { test, expect } = require('@playwright/test');

test('should verify the first product after successful login', async ({page}) => {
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
    await userEmail.fill(process.env.USER_EMAIL);
    await userPassword.fill(process.env.USER_PASSWORD);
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

test('should complete the end-to-end purchase flow successfully', async ({ page }) =>{
    // entrando na página:
    await page.goto('https://rahulshettyacademy.com/client/');

    // localizadores:
    const userEmail = page.locator('#userEmail');
    const userPassword = page.locator('#userPassword');
    const login = page.locator('#login');
    const allProducts = page.locator('.card-body');
    const productName = 'ZARA COAT 3' // produto que será selecionado

    // preenchendo as informações e click no login:
    await userEmail.fill(process.env.USER_EMAIL);
    await userPassword.fill(process.env.USER_PASSWORD);
    await login.click();
    await allProducts.first().waitFor(); // espera a página carregar os produtos após o login

    // localizar a quantidade total de produtos:
    const count = await allProducts.count();
    // página com mais de um produto: o for vai percorrer os produtos um por um
    // se i for igual ao nome do produto procurado será adicionado ao carrinho:
    for(let i = 0; i < count; i++) // let i = 0: cria uma variável chamada i e começa pelo primeiro produto
    {
        if(await allProducts.nth(i).locator('b').textContent() === productName){
            // add ao carrinho:
             await allProducts.nth(i).locator('text = Add To Cart').click();
             break;
        }
    }
   //await page.pause(); 
   // localizador do botão do carrinho e click:
   const card = page.locator("[routerlink='/dashboard/cart']");
   await card.click();
   await page.locator('div li').first().waitFor(); // espera os produtos do carrinho carregarem após o click
   // esse passo é necessário pois o .isVisible() usado a seguir não possui auto-waiting
   // localizador do produto colocado no carrinho:
   const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
   // h3 é a tag no dom, has-text encontra o localizador através do texto 
   // .isVisible() é uma função booleana, irá retornar true ou false
   expect(bool).toBeTruthy(); // queremos que seja verdadeiro
/*
== compara os valores permitindo conversão de tipos. Ex: console.log(5 == '5');  // true (não importa o tipo)
=== compara os valores e também os tipos. Ex: console.log(5 === '5'); // false (falso porque número com string não são iguais)
*/
    // prosseguindo para o Checkout:
    await page.locator('text=Checkout').click();
    // preenchendo o seletor do país:
    //é uma Autocomplete Dropdown (lista suspensa com sugestões automáticas)
    await page.locator("[placeholder='Select Country']").pressSequentially('ind'); 
    // .pressSequentially() é usado para digitar letra por letra, diferente do .fill()
    // se ainda assim o tempo não for suficiente e falhar use um delay:
    //await page.locator("[placeholder='Select Country']").pressSequentially('ind', {delay: 150});
    // localizador dos botões de opções:
    const dropdown = page.locator('.ta-results');
    await dropdown.waitFor();
    const optionsCount = await dropdown.locator('button').count(); // vai guardar a quantidade de opções
    // percorrer as opções:
    for(let i = 0; i < optionsCount; ++i){
        const text = await dropdown.locator('button').nth(i).textContent(); // guardando o nome para verificar
        if(text === ' India'){
            await dropdown.locator('button').nth(i).click();
            break;
        }
    }
    // preenchendo os dados do cartão:
    const cvvCode = page.locator('div.field.small').filter({ hasText: 'CVV Code' }).locator('input');
    await cvvCode.fill('123');
    const nameCard = page.locator('div.field').filter({ hasText: 'Name on Card ' }).locator('input');
    await nameCard.fill('Rahul Shetty');
    const coupon = page.locator("[name='coupon']");
    await coupon.fill('rahulshettyacademy');
    await page.locator("[type='submit']").click();
    // confirmar que o cupom foi aplicado:
    console.log(await page.locator("[style='color: green;']").textContent());
    await expect(page.locator("[style='color: green;']")).toContainText('* Coupon Applied');
    // confirmando o e-mail da sessão 'Shipping Information':
    await expect(page.locator(".user__name [type='text']").first()).toHaveText(process.env.USER_EMAIL);

    // finalizando a compra:
    const placeOrder = page.locator('.actions a');
    await placeOrder.click();
    // na página do pedido finalizado confirmar texto de compra realizada com sucesso:
    await expect(page.locator('.hero-primary')).toHaveText(' Thankyou for the order. ');
    // pega o código do pedido:
    const orderId = await page.locator('.em-spacer-1 .ng-star-inserted').textContent();
    console.log(orderId);

    // verificação se o pedido está na aba orders:
    const ordersMenu = page.locator("li [routerlink='/dashboard/myorders']");
    await ordersMenu.click();
    await page.locator(".ng-star-inserted tr.ng-star-inserted").first().waitFor();
    // quantidade de pedidos:
    const rows = await page.locator('tbody tr');
    // percorrer todos os pedidos até encontrar o correto:
    for(let i = 0; i < await rows.count(); ++i){
        const rowOrderId = await rows.nth(i).locator("th").textContent(); // o segundo .locator esta buscando dentro do rows do loop
        if(orderId.includes(rowOrderId)){
            await rows.nth(i).locator('button').first().click(); // clicar no botão view do pedido
            break;
        }
    }
    // confirmar título na página final do pedido:
    console.log(await page.locator('.tagline').textContent());
    await expect(page.locator('.tagline')).toHaveText('Thank you for Shopping With Us');
    // confirmando o código do pedido na página final:
    const orderIdDetails = await page.locator('.col-text').textContent();
    expect(orderId.includes(orderIdDetails)).toBeTruthy();
});