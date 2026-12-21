// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests', // qual pasta de teste você vai rodar 
  timeout: 30*1000, // o tempo de espera padrão é 30ms, aqui você pode alterar para mais ou menos
    // timeout: controla quanto tempo o Playwright permite que um teste inteiro seja executado.
  expect: {
    timeout: 5000,
  },
    // expect.timeout: controla quanto tempo uma asserção (expect) espera até que uma condição seja satisfeita.
  reporter: 'html',
    use: {

    browserName: 'chromium',
    //browserName: 'firefox',
    //browserName: 'webkit',
    headless: false, // quando em false ele vai rodar como se usasse o comando com --headed

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */

  },

});

module.exports = config