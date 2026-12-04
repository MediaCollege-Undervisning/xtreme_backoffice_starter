# Opgaver – Xtreme Fitness backoffice

Fag: **Serverside programmering**

Her er alle opgaverne fra start til slut. Tag dem i rækkefølge, de bygger videre på hinanden.

I bygger en klient til et API, men I skal også forstå serveren: Hvordan et request går fra route til database
og tilbage som et response med en statuskode. Derfor tester I API'et i Postman, læser serverkoden og
håndterer fejl ud fra statuskoderne.

## Sådan arbejder I

1. Lav opgaven, og test den i browseren.
2. Ret `- [ ]` til `- [x]` her i filen, både på opgaven og på commit-linjen under den.
3. **Commit og push efter HVER opgave**, så kan jeres underviser følge med:
   ```bash
   git add .
   git commit -m "Opgave 2.5: Sidebar med NavLink og aktivt menupunkt"
   git push
   ```

**Skriv en sigende commitbesked.** Den skal fortælle, *hvad* I har lavet, så man kan forstå det
uden at åbne koden. Start med opgavenummeret.

- God: `Opgave 3.5: Blogs henter data med en loader`
- God: `Opgave 5.7: ConfirmModal, før en blog bliver slettet`
- Dårlig: `fix`, `opdatering`, `virker nu`, `asdf`

Retter I noget fra en tidligere opgave, så skriv det: `Ret 2.5: Aktivt menupunkt blev ikke markeret`.

På GitHub vises filen som en tjekliste med flueben.

Hver `.jsx`-fil har en kommentar med flere detaljer og de CSS-klasser, I kan bruge.
Design: se Figma-linket i [README.md](README.md).

---

## 1. Opsætning

- [ ] 1.1 Klon jeres repo, kør `npm install` og `npm run dev`. Siden viser "Xtreme Fitness backoffice".
- [ ] 1.2 Tilføj jeres underviser som collaborator på jeres repo på GitHub: **Settings** → **Collaborators** → **Add people** → skriv `AnneLundM` → **Add**.
- [ ] 1.3 Start API'et på `http://localhost:3042`, og tjek at http://localhost:3042/blogs giver data i browseren.
- [ ] 1.4 Kig i `styles/base/variables.css`, og find farverne og fontene fra Figma.
- [ ] 1.5 Første commit og push.
- [ ] 1.6 Test API'et i Postman, før I koder mod det. Importér `[mcd]/postman/postman_collection.json` fra API-mappen.
  Prøv GET `/blogs`, GET `/blog/:id` (med et rigtigt og et forkert id) og POST `/auth/signin` (med rigtig og forkert adgangskode).
  Læg mærke til statuskoden (200, 400, 401, 404) og til `status`, `message` og `data` i svaret.

## 2. Skelettet: routing og layout

Byg det store først, så I hurtigt har et backoffice, man kan klikke rundt i. De fleste små komponenter bygger I,
når I får brug for dem. `Button` kommer dog først, fordi 404-siden og PageHeader skal bruge den.
Routeren kommer før Sidebar, fordi `NavLink` kun virker inde i en router.

- [ ] 2.1 `Button` med varianterne primary, outline, ghost og danger. Test den under `<h1>` i `main.jsx`.
  Byg også `to`-proppen (knappen bliver et `<Link>`), men den kan først testes, når routeren virker.
  - [ ] Commit og push med en sigende besked
- [ ] 2.2 `Routes.jsx`: alle adresserne med tomme sider (bare en overskrift på hver). Erstat `<h1>` i `main.jsx` med jeres routing.
  - [ ] Commit og push med en sigende besked
- [ ] 2.3 `404.jsx` for ukendte adresser, med en `Button to="/backoffice"` tilbage til oversigten
  - [ ] Commit og push med en sigende besked
- [ ] 2.4 `icons.js`: Saml de ikoner fra react-icons, I skal bruge i menuen, ét sted.
  - [ ] Commit og push med en sigende besked
- [ ] 2.5 `Sidebar` med logo og menupunkter (array + `map()`) og `NavLink`, aktivt punkt markeret
  - [ ] Commit og push med en sigende besked
- [ ] 2.6 `Topbar`. Brugerens navn og "Log ud" kommer i afsnit 4.
  - [ ] Commit og push med en sigende besked
- [ ] 2.7 `BackofficeLayout`: Sidebar + Topbar + siden i midten (`<Outlet />`). Læg backoffice-ruterne ind i layoutet.
  - [ ] Commit og push med en sigende besked
- [ ] 2.8 `PageHeader`. Sæt den øverst på hver side, med "Opret ny"-knap, hvor Figma har en.
  - [ ] Commit og push med en sigende besked
- [ ] 2.9 Man kan klikke rundt mellem alle sider via menuen, og de tomme sider ligner Figma.
  - [ ] Commit og push med en sigende besked

## 3. Hent data med dataloaders

Først henter I data på Blogs-siden, som I plejer (`useEffect` + `fetch`). Derefter viser jeres underviser
dataloaders, og I bygger om. Så kan I selv mærke forskellen.

- [ ] 3.0 Læs serveren, før I henter data. Åbn i API-mappen:
  `lib/routes/blogs/blogs.route.js`, `lib/handlers/blogs/blogs.handler.js` og `lib/db/models/blog.model.mjs`.
  Skriv med jeres egne ord i en `NOTER.md`, hvad der sker fra request til response:
  route → handler → database (model) → response med statuskode. Hvilke felter har en blog, og hvilke er påkrævet?
  - [ ] Commit og push med en sigende besked
- [ ] 3.1 `settings.jsx`: Brug `serverPath` i stedet for at skrive adressen flere steder.
  - [ ] Commit og push med en sigende besked
- [ ] 3.2 Hent blogs (GET `/blogs`), som I plejer, og vis dem i en tabel (`table.css`) med `formatDate` (lav den i `helpers/formatDate.jsx`). Husk `response.ok`!
  - [ ] Commit og push med en sigende besked
- [ ] 3.3 Saml jeres fetch-kode ét sted i `api/apiFetch.jsx`, så den ikke skal skrives på hver side.
  - [ ] Commit og push med en sigende besked
- [ ] 3.4 Skift routeren til `createBrowserRouter` + `RouterProvider`, så I kan bruge loaders. Alle sider virker stadig.
  - [ ] Commit og push med en sigende besked
- [ ] 3.5 Byg Blogs om: en `loader` henter blogs, og siden bruger `useLoaderData()`. Fjern `useEffect`. Hvad blev nemmere?
  - [ ] Commit og push med en sigende besked
- [ ] 3.6 `errorElement`: Vis en fejlside, hvis en loader fejler (prøv at stoppe API'et).
  - [ ] Commit og push med en sigende besked
- [ ] 3.7 Udtalelser (GET `/reviews`) med en loader
  - [ ] Commit og push med en sigende besked
- [ ] 3.8 `Badge` og Brugere (GET `/users`) med en loader. Rollen vises som Badge.
  - [ ] Commit og push med en sigende besked
- [ ] 3.9 Beskeder (GET `/messages`) med en loader og faner: Alle, Ulæste, Læste
  - [ ] Commit og push med en sigende besked
- [ ] 3.10 Detaljesider: Ret-siderne for blog, udtalelse og bruger får en loader, der henter ét element ud fra id i adressen (`params`). Vis bare titlen/navnet indtil videre.
  - [ ] Commit og push med en sigende besked
- [ ] 3.11 Oversigt: én loader henter blogs, beskeder, udtalelser og brugere på én gang (`Promise.all`). Vis tallene og de nyeste beskeder og blogindlæg.
  - [ ] Commit og push med en sigende besked

## 4. Login og tokens

Indtil nu har API'et kørt med `USE_JWT=false`, så alt er åbent. I dette afsnit slår I token-tjekket til.

- [ ] 4.1 Formular-komponenter: `FormField`, `Input`, `Textarea`, `Select` og `ImageInput` (med forhåndsvisning). Login-siden skal bruge dem.
  - [ ] Commit og push med en sigende besked
- [ ] 4.2 `AuthContext`, `AuthProvider` og `useAuthContext` (token + user i localStorage)
  - [ ] Commit og push med en sigende besked
- [ ] 4.3 Login-siden med react-hook-form + yup og fejlbesked ved forkert login
  - [ ] Commit og push med en sigende besked
- [ ] 4.4 Kun brugere med rollen admin kan logge ind.
  - [ ] Commit og push med en sigende besked
- [ ] 4.5 `ProtectedRoute`: Backoffice kræver login.
  - [ ] Commit og push med en sigende besked
- [ ] 4.6 Topbar viser brugerens navn, og "Log ud" virker.
  - [ ] Commit og push med en sigende besked
- [ ] 4.7 Slå token-tjekket til i API'et: Sæt `USE_JWT=true` i API'ets `.env.local`, og genstart API'et.
  Nu svarer GET `/messages` og GET `/users` med **401**. Tjek det i Postman og på jeres Beskeder- og Brugere-sider.
  - [ ] Commit og push med en sigende besked
- [ ] 4.8 `apiFetch` sender token med til API'et (`Authorization: Bearer ...`). Nu virker Beskeder og Brugere igen.
  - [ ] Commit og push med en sigende besked
- [ ] 4.9 Opret blog (POST): `BlogForm` med validering og billede (FormData, `image`)
  - [ ] Commit og push med en sigende besked
- [ ] 4.10 Ret blog (PUT): samme formular, udfyldt med data fra loaderen
  - [ ] Commit og push med en sigende besked
- [ ] 4.11 Slet blog (DELETE). Efter slet skal listen opdateres (`useRevalidator()` eller `navigate`). "Er du sikker?" kommer i opgave 5.7.
  - [ ] Commit og push med en sigende besked
- [ ] 4.12 Opret, ret og slet udtalelser (JSON i stedet for FormData)
  - [ ] Commit og push med en sigende besked
- [ ] 4.13 Beskeder: marker som læst/ulæst (PUT `/message`) og slet
  - [ ] Commit og push med en sigende besked
- [ ] 4.14 Brugere: opret, ret og slet. Adgangskoden er valgfri ved ret, man kan ikke slette sig selv eller ændre sin egen rolle.
  - [ ] Commit og push med en sigende besked

## 5. Optimér UX

Nu virker det hele. Brug backoffice som en bruger, og find de steder, hvor man bliver i tvivl:
Sker der noget? Gik det godt? Er listen tom, eller er den ved at blive hentet?
Byg de små komponenter (Figma: "Komponenter") som løsninger på de problemer.

- [ ] 5.1 `Loading`: Vis en indlæser, mens en loader henter data (`useNavigation()`).
  - [ ] Commit og push med en sigende besked
- [ ] 5.2 Knapper viser "Gemmer..." og kan ikke klikkes to gange, mens en formular sendes.
  - [ ] Commit og push med en sigende besked
- [ ] 5.3 `Alert`: Pæne fejlbeskeder i jeres `errorElement` og i formularerne.
  - [ ] Commit og push med en sigende besked
- [ ] 5.4 `Icon`: ikon i farvet cirkel (primary og danger)
  - [ ] Commit og push med en sigende besked
- [ ] 5.5 `EmptyState` med props: `icon`, `title`, `text` og `btn`. Vis den, når en liste er tom.
  - [ ] Commit og push med en sigende besked
- [ ] 5.6 `SearchField` + `filter()` på listerne. EmptyState, når søgningen ikke finder noget.
  - [ ] Commit og push med en sigende besked
- [ ] 5.7 `Modal` og `ConfirmModal`: "Er du sikker?", før noget bliver slettet
  - [ ] Commit og push med en sigende besked
- [ ] 5.8 Toasts (react-toastify), når noget er oprettet, rettet eller slettet
  - [ ] Commit og push med en sigende besked
- [ ] 5.9 Fejl ud fra statuskoden: **401** (ikke logget ind, eller token er udløbet) → log ud og send til login.
  **404** → "findes ikke"-besked. **500** → "Der skete en fejl på serveren. Prøv igen."
  Tip: Lad `apiFetch` kaste en fejl med statuskoden, så jeres `errorElement` kan læse den med `useRouteError()`.
  - [ ] Commit og push med en sigende besked

## 6. Afslutning

- [ ] 6.1 Gennemgå alle sider: loading, fejl og tom liste vises pænt.
  - [ ] Commit og push med en sigende besked
- [ ] 6.2 `npm run lint` giver ingen fejl.
  - [ ] Commit og push med en sigende besked
- [ ] 6.3 Ingen `console.log` og ingen inline styles tilbage
  - [ ] Commit og push med en sigende besked
- [ ] 6.4 Sammenlign med Figma, og ret de sidste detaljer.
  - [ ] Commit og push med en sigende besked

## 7. Valgfri udfordring: byg selv på serveren

Til jer, der er færdige før tid. Lav ændringerne i jeres egen kopi af API'et, og test i Postman, før I bruger dem i backoffice.

- [ ] 7.1 Tilføj et nyt felt til blog-modellen, fx `readTime` (læsetid i minutter). Det skal kunne gemmes ved opret og ret, og det skal vises i backoffice.
  - [ ] Commit og push med en sigende besked
- [ ] 7.2 Lav et nyt endpoint, fx GET `/stats` med antal blogs, ulæste beskeder, udtalelser og brugere. Lav route og handler efter samme mønster som de andre, og brug det på Oversigt-siden i stedet for fire kald.
  - [ ] Commit og push med en sigende besked
