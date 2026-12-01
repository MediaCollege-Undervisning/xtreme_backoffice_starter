# Opgaver – Xtreme Fitness backoffice

Her er alle opgaverne fra start til slut. Tag dem i rækkefølge, de bygger videre på hinanden.

**Sådan tjekker I af:** Når en opgave virker, retter I `- [ ]` til `- [x]` her i filen.
Commit og push bagefter, fx `git commit -m "Opgave 2.3: Sidebar"`, så kan jeres underviser følge med.
På GitHub vises filen som en tjekliste med flueben.

Hver `.jsx`-fil har en kommentar med flere detaljer og de CSS-klasser, I kan bruge.
Design: se Figma-linket i [README.md](README.md).

---

## 1. Opsætning

- [ ] 1.1 Klon jeres repo, kør `npm install` og `npm run dev`. Siden viser "Xtreme Fitness backoffice".
- [ ] 1.2 Start API'et på `http://localhost:3042`, og tjek at http://localhost:3042/blogs giver data i browseren.
- [ ] 1.3 Kig i `styles/base/variables.css`, og find farverne og fontene fra Figma.
- [ ] 1.4 Første commit og push.

## 2. Små komponenter (Figma: "Komponenter")

> **Test på forsiden, mens I bygger:** Så snart en komponent virker, så sæt den ind i `main.jsx` under `<h1>`.
> Prøv den med forskellige props og varianter, fx `<Button variant="outline">Annuller</Button>`
> og `<Badge variant="green">Aktiv</Badge>`. Så kan I se den i browseren og sammenligne med Figma,
> før routingen er på plads.

- [ ] 2.1 `Button` med varianterne primary, outline, ghost og danger
- [ ] 2.2 `Badge` og `Alert`
- [ ] 2.3 `PageHeader`
- [ ] 2.4 `Loading`
- [ ] 2.5 `ErrorMessage`
- [ ] 2.6 `EmptyState`
- [ ] 2.7 Alle komponenterne fra afsnit 2 kan ses på forsiden i alle varianter og ligner Figma.

## 3. Layout og routing

- [ ] 3.1 `Sidebar` med logo og menupunkter (array + `map()`), aktivt punkt markeret
- [ ] 3.2 `Topbar`. Bruger og "Log ud" kan vente til opgave 7.
- [ ] 3.3 `BackofficeLayout`: Sidebar + Topbar + siden i midten
- [ ] 3.4 `Routes.jsx`: alle adresserne. Erstat `<h1>` i `main.jsx` med jeres routing.
- [ ] 3.5 `404.jsx` for ukendte adresser
- [ ] 3.6 Man kan klikke rundt mellem alle (tomme) sider via menuen.
- [ ] 3.7 Ryd forsiden op: Fjern test-komponenterne fra `main.jsx`, når routingen virker.

## 4. Hent data fra API'et

- [ ] 4.1 `settings.jsx`: Brug `serverPath` i stedet for at skrive adressen flere steder.
- [ ] 4.2 Hent blogs (GET `/blogs`), og vis titlerne på Blogs-siden.
- [ ] 4.3 Vis `Loading`, mens der hentes, og `ErrorMessage`, hvis det fejler (husk `response.ok`!)
- [ ] 4.4 Saml jeres fetch-kode ét sted: `api/apiFetch.jsx` og/eller en custom hook i `hooks/`.

## 5. Listesider

- [ ] 5.1 Blogs i en tabel (`table.css`) med `formatDate`
- [ ] 5.2 Søgefelt (`SearchField` + `filter()`)
- [ ] 5.3 `EmptyState`, når listen er tom, eller når søgningen ikke finder noget
- [ ] 5.4 Udtalelser (GET `/reviews`), samme mønster som Blogs
- [ ] 5.5 Brugere (GET `/users`) med rolle som `Badge`
- [ ] 5.6 Beskeder (GET `/messages`) med faner: Alle, Ulæste, Læste

## 6. Formular-komponenter

- [ ] 6.1 `FormField`, `Input`, `Textarea` og `Select`
- [ ] 6.2 `ImageInput` med forhåndsvisning af billedet
- [ ] 6.3 Test felterne på en af jeres sider (fx BlogForm), før I bygger hele formularen.

## 7. Login

- [ ] 7.1 `AuthContext`, `AuthProvider` og `useAuthContext` (token + user i localStorage)
- [ ] 7.2 Login-siden med react-hook-form + yup og fejlbesked ved forkert login
- [ ] 7.3 Kun brugere med rollen admin kan logge ind.
- [ ] 7.4 `ProtectedRoute`: Backoffice kræver login.
- [ ] 7.5 Topbar viser brugerens navn, og "Log ud" virker.
- [ ] 7.6 Send token med til API'et (Authorization: Bearer ...).

## 8. Opret, ret og slet

- [ ] 8.1 `Modal` og `ConfirmModal` ("Er du sikker?")
- [ ] 8.2 Slet blog (DELETE) med ConfirmModal + toast (react-toastify)
- [ ] 8.3 Opret blog: `BlogForm` med validering og billede (FormData, `image`)
- [ ] 8.4 Ret blog: samme formular, hent blogindlægget ud fra id i adressen
- [ ] 8.5 Opret, ret og slet udtalelser (JSON i stedet for FormData)
- [ ] 8.6 Beskeder: marker som læst/ulæst (PUT `/message`) og slet
- [ ] 8.7 Brugere: opret, ret og slet. Adgangskoden er valgfri ved ret, man kan ikke slette sig selv eller ændre sin egen rolle.

## 9. Oversigt

- [ ] 9.1 Tal: antal blogs, ulæste beskeder, udtalelser og brugere
- [ ] 9.2 De nyeste beskeder og blogindlæg

## 10. Afslutning

- [ ] 10.1 Gennemgå alle sider: loading, fejl og tom liste vises pænt.
- [ ] 10.2 `npm run lint` giver ingen fejl.
- [ ] 10.3 Ingen `console.log` og ingen inline styles tilbage
- [ ] 10.4 Sammenlign med Figma, og ret de sidste detaljer.
