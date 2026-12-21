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

test('UI Controls', async ({ page }) => {
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    
    // localizadores:
    const userName = page.locator('#username'); 
    const password = page.locator("[type='password']");
    const signIn = page.locator('#signInBtn');
    // preenche login e senha:
    await userName.fill('rahulshettyacademy');
    await password.fill('Learning@830$3mK2'); 
    // localizador do botão suspenso, para selecionar a opção:
    const dropdown = page.locator('select.form-control');
    // para clicar na opção desejada:
    await dropdown.selectOption('consult');
    // localizador para selecionar entre O Admin e O User:
    await page.locator('.radiotextsty').last().click();
    // após clicar em user vai aparecer uma pergunta, localizador do ok:
    await page.locator('#okayBtn').click();
    // assertion, afirmações, conferência:
    await expect(page.locator('.radiotextsty').last()).toBeChecked(); // confere se o botão foi clicado
    console.log(await page.locator('.radiotextsty').last().isChecked()); // vai imprimir true ou false
    // localizador do botão de aceitar os termos:
    await page.locator('#terms').click();
    await expect(page.locator('#terms')).toBeChecked(); // conferência se o botão foi selecionado
    // desselecionar o botão de aceitar termo:
    await page.locator('#terms').uncheck();
    expect(await page.locator('#terms').isChecked()).toBeFalsy(); // confere se o botão não está clicado, espera resultado falso
    console.log(await page.locator('#terms').isChecked()); // vai imprimir false no terminal

    // verificar se a tag no canto direito está piscando:
    const documentLink = page.locator("[href*='documents-request']");
    await expect(documentLink).toHaveAttribute('class', 'blinkingText');

    //await page.pause(); // abre o playwright inspector
});

test('Child Windows handling ', async ({ browser }) =>{
// child windows é uma nova aba, neste caso quando clica no documentLink abre uma nova aba/página
    // é criado novo contexto e nova página, acessa o site e clica no link piscando no canto, isso abre uma nova aba
    const context = await browser.newContext();
    const page = await context.newPage();
    const userName = page.locator('#username'); 
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    const documentLink = page.locator("[href*='documents-request']");
    
    // para trabalhar na nova aba:
    // é necessário que os dois códigos rodem juntos, em paralelo, para isso usamos o Promise.all():
    const [newPage] = await Promise.all([   // newPage está entre [] pois é um array, pode abrir mais de uma aba/página
        context.waitForEvent('page'), // fica atento a nova aba/página (estados: pendente, rejeitado, realizado)
        await documentLink.click(), // abre a nova aba/página
        ]);
    // o teste só irá prosseguir quando as duas 'promessas' forem realizadas
    // como a nova página está na const [newPage], para navegar pela nova página use newPage
    // localizar texto em vermelho da aba/página nova:
    const text = await newPage.locator('.red').textContent();
    console.log(text);
    // como dividir o texto:
    const arrayText = text.split('@'); // vai dividir o texto a partir do @
    // texto original: Please email us at mentor@rahulshettyacademy.com with your queries
    // o texto é dividido em dois lados 0(Please email us at mentor) e 1(rahulshettyacademy.com with your queries) 
    const domain = arrayText[1].split(' ')[0]; // primeiro seleciona o lado [1]
    // depois separa com outro .split a partir dos espaços em branco ' '
    // por fim, seleciona o texto [0] desse segundo split 
    console.log(domain);

    // agora a missão é voltar para a aba/página original e preencher o login com o domain:
    await page.locator('#username').fill(domain); // use page para voltar para a aba/página original
    console.log(await page.locator('#username').inputValue()); // .inputValue retorna o valor atualmente preenchido no campo
    // diferença entre .textContent() e .inputValue(): 
    // .textContent() retorna o conteúdo de texto de um elemento no DOM (inspecionar)
    // .inputValue() retorna o valor atual de um campo de formulário (o que foi preenchido)
});

