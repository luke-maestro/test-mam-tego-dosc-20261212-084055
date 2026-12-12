import { test } from "node:test";
import assert from "node:assert/strict";
import worker, { szukaj, TRENINGI } from "../src/index.js";

const OBEJSCIE = "sekret-testowy";
const pobierz = async (sciezka) =>
  worker.fetch(new Request(`https://przyklad.invalid${sciezka}`, { headers: { "x-obejscie": OBEJSCIE } }), { OBEJSCIE });

test("szukaj zwraca treningi tego rodzaju, bez wielkości liter i spacji, a bez rodzaju wszystkie", () => {
  assert.deepEqual(szukaj(TRENINGI, "  BiEg "), [TRENINGI[0]]);
  assert.deepEqual(szukaj(TRENINGI, ""), TRENINGI);
});

test("strona z ?rodzaj=bieg pokazuje bieg bez roweru, a strona ma formularz GET", async () => {
  const odpowiedz = await pobierz("/?rodzaj=bieg");
  const tekst = await odpowiedz.text();
  assert.equal(odpowiedz.status, 200);
  assert.match(tekst, /· bieg ·/);
  assert.doesNotMatch(tekst, /· rower ·/);
  assert.match(await (await pobierz("/")).text(), /<form method="get"[^>]*>.*name="rodzaj"/);
});

test("rodzaj wraca na stronę zakodowany", async () => {
  const tekst = await (await pobierz("/?rodzaj=" + encodeURIComponent('<b>"x'))).text();
  assert.doesNotMatch(tekst, /<b>/);
  assert.match(tekst, /&lt;b&gt;&quot;x/);
});

test("brak treningów szukanego rodzaju daje komunikat zamiast listy", async () => {
  const tekst = await (await pobierz("/?rodzaj=pływanie")).text();
  assert.match(tekst, /Brak treningów tego rodzaju/);
  assert.doesNotMatch(tekst, /<li>/);
});
