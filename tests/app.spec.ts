import { expect, test, type Page } from "@playwright/test";
async function onboard(page: Page) {
  const click = (name: string) =>
    page.getByRole("button", { name, exact: true }).click();
  await page.goto("/?demo=1");
  await click("Ingresar a la demo");
  const email = page.getByPlaceholder("nombre.apellido@epn.edu.ec");
  await email.fill("prueba@epn.edu.ec.test");
  await expect(
    page.getByRole("button", { name: "Enviar código" }),
  ).toBeDisabled();
  await click("Usar correo de ejemplo");
  await click("Enviar código");
  await click("Autocompletar código");
  await click("Verificar código");
  await click("Crear mi perfil");
  await page.getByPlaceholder("Ej. Andrea Morales").fill("Andrea Morales");
  for (let i = 0; i < 3; i++) await click("Continuar");
  await click("¡Listo, a descubrir!");
  await expect(page.getByText("Daniela Guamán")).toBeVisible();
}
test("Acceso, coincidencia, chat y bloqueo", async ({ page }) => {
  await onboard(page);
  const click = (name: string) =>
    page.getByRole("button", { name, exact: true }).click();
  await click("Conectar");
  await click("Enviar mensaje");
  await page.getByPlaceholder("Escribe un mensaje…").fill("¡Hola, Daniela!");
  await click("Enviar");
  await expect(page.getByText("¡Hola, Daniela!")).toBeVisible();
  await click("Bloquear o reportar");
  await click("Bloquear");
  await click("Perfil");
  await click("Bloqueados (1)");
  await click("Desbloquear");
  await expect(page.getByText("No has bloqueado a nadie.")).toBeVisible();
});
test("Agenda, creación de grupo, persistencia y chat", async ({ page }) => {
  await onboard(page);
  const click = (name: string) =>
    page.getByRole("button", { name, exact: true }).click();
  await click("Grupos");
  await click("Crear grupo");
  await page
    .getByPlaceholder("Ej. Repaso de Física II")
    .fill("Estudio para cálculo");
  await click("Publicar grupo");
  await click("Ver en Agenda");
  await expect(page.getByText("Estudio para cálculo").first()).toBeVisible();
  await page.reload();
  await click("Chats");
  await page.getByText("Estudio para cálculo").click();
  await expect(page.getByText("Chat grupal")).toBeVisible();
});
test("Filtros, modo estudio, privacidad y edición en pantalla pequeña", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 680 });
  await onboard(page);
  const click = (name: string) =>
    page.getByRole("button", { name, exact: true }).click();
  await click("Estudio");
  await click("Filtros");
  await click("Matemática");
  await page.getByRole("button", { name: /Ver [0-9]+ perfil/ }).click();
  await expect(page.getByText("Valentina Andrade")).toBeVisible();
  await click("Ver perfil");
  await expect(page.getByText("Horarios compatibles")).toBeAttached();
  await click("Volver");
  await click("Perfil");
  await click("Editar");
  await page.getByLabel("Sobre mí").fill("Me gustan los deportes.");
  await click("Guardar cambios");
  await page.reload();
  await click("Perfil");
  await expect(page.getByText("Me gustan los deportes.")).toBeVisible();
  await expect(page.getByText("Mostrar mi horario")).toBeVisible();
});
test("El acceso real no ofrece datos de prueba", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const login = page.getByRole("button", {
    name: "Ingresar con correo institucional",
  });
  test.skip(!(await login.count()), "Se necesita configuración de Supabase");
  await login.click();
  await expect(page.getByText("Usar correo de ejemplo")).toHaveCount(0);
  await page
    .getByPlaceholder("nombre.apellido@epn.edu.ec")
    .fill("a@epn.edu.ec.invalid");
  await expect(
    page.getByRole("button", { name: "Enviar código" }),
  ).toBeDisabled();
});
test("Demo directa, solicitudes y navegación de Android", async ({ page }) => {
  await page.goto("/?demo=1&quick=1");
  await expect(page.getByText("Daniela Guamán")).toBeVisible();
  const click = (name: string) =>
    page.getByRole("button", { name, exact: true }).click();
  await click("Grupos");
  await expect(page.getByText("24 grupos")).toBeVisible();
  await page.getByText("Club de integrales").click();
  await page
    .getByRole("button", { name: "Aceptar", exact: true })
    .first()
    .click();
  await expect(
    page.getByRole("button", { name: "Aceptar", exact: true }),
  ).toHaveCount(2);
  await page.goBack();
  await expect(page.getByText("2 solicitudes")).toBeVisible();
  await page.getByText("Ruta al Pichincha").click();
  await click("Solicitar unirme");
  await expect(page.getByText("Solicitud pendiente")).toBeVisible();
  await expect(page.getByRole("button", { name: "Chat grupal" })).toBeVisible({
    timeout: 10000,
  });
  await click("Chat grupal");
  await expect(page.getByText(/Aceptamos tu solicitud/)).toBeVisible();
});
