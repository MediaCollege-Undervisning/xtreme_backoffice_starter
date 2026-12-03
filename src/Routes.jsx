/* Routes.jsx - alle ruter samlet ét sted.

   Opgave:
   - Sæt routing op med react-router-dom, som I plejer (opgave 2.1).
   - I opgave 3.4 skifter I til createBrowserRouter + RouterProvider, så I kan bruge loaders.
   - Sider, der skal have en adresse:
     /login                      Login (uden sidebar og topbar)
     /backoffice                 Oversigt
     /backoffice/blogs           Blogs (+ opret og ret ét blogindlæg)
     /backoffice/reviews         Udtalelser (+ opret og ret)
     /backoffice/messages        Beskeder
     /backoffice/users           Brugere (+ opret og ret)
     alt andet                   404-siden
   - Backoffice-siderne skal vises inde i BackofficeLayout (sidebar + topbar).
     Start uden layoutet; det lægger I på i opgave 2.6.
   - Backoffice må kun vises, når man er logget ind (ProtectedRoute, opgave 4.4). */
