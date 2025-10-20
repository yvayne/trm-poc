import { defineConfig } from "@playwright/test";

export default defineConfig({
  workers: 1, // Número de workers para ejecutar pruebas en paralelo by default=1 and FullyParallel=false
  fullyParallel: false, // Ejecutar pruebas en paralelo true or false
  testDir: "./tests", // Carpeta donde estarán los test
  timeout: 120000, // Tiempo máximo por prueba
  use: {
    headless: true, // set true when running in CI and false when running locally
    viewport: { width: 1550, height: 1000 },
    //viewport: null,
    //launchOptions: { args: ['--start-maximized'] }, // Iniciar el navegador maximizado
    actionTimeout: 10000, // Tiempo máximo para acciones individuales
    ignoreHTTPSErrors: true,
    video: "retain-on-failure", // Guardar video solo si la prueba falla
    screenshot: "only-on-failure", // Tomar capturas de pantalla solo en fallos
  },
  reporter: [["list"], ["html", { outputFolder: "playwright-report" }]],
});
