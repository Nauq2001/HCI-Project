# Medical Dashboard

## Projekt Idee
Web-basierten Dachboards zur Unterstützung der Ärztinnen im
Praxisalltag. 
- **Praxisalltag** ➜ *subject of research*
- **Dashboard** ➜ *Möglichst viele Informationen der Patientinnen in einem benutzbaren interaktiven User Interface*

The structure of the main folders in our project

```
hci-app/
├── node_modules/      # Contains all installed project dependencies
├── src/               # Main source code of the application
│   ├── assets/        # Static assets like images or icons
│   ├── components/    # Reusable UI components (e.g., Header, Sidebar)
│   ├── pages/         # Different application pages (e.g., Login, Appointment)
│   ├── router/        # Routing configuration for navigation

```

### 1. Was sind die Haupt-Komponenten und Funktionen der Anwendung?
   Die Anwendung ist ein medizinisches Dashboard mit folgenden Kernfunktionen:

- LoginPage & ForgotPasswordPopup
→ Authentifizierung & Passwort-Wiederherstellung

- OverviewPage
→ Dashboard mit Patient*innen, Notizen und Statistiken

- AppointmentPage
→ Verwaltung und Planung von Terminen

- MyPatientPage
→ Detaillierte Patientenakte inkl. Behandlungsverlauf & Dokumente

- MedicinePage
→ Rezeptverwaltung und PDF-Export für verschriebene Medikamente

- Header & Sidebar
→ Navigation, Benutzeroptionen, Logout und Darkmode

### 2. Welche Bibliotheken und Tools werden neben React benötigt?
   Kategorie	Tool/Bibliothek
   Routing	react-router-dom
   Styling	Tailwind CSS
   Icons	lucide-react, react-icons
   PDF-Export	jspdf
   Build Tool	Vite
   State Management	useState, useEffect, useContext (kein Redux nötig)
   Code Qualität	eslint, prettier

### 3. Werden mobile und Desktop-Ansichten benötigt?
   Ja, die Anwendung ist responsiv und unterstützt sowohl mobile als auch Desktop-Ansichten, umgesetzt mit Tailwind CSS Breakpoints (sm, md, lg, etc.).

### 4. Welche Daten werden benötigt und wo können Sie diese finden?
Lokale Daten: Termine, Patientennotizen und Zustände werden im localStorage gespeichert (z. B. appointmentTasks, appointmentRequests).

Patientendaten aus einer medizinischen Datenbank (z. B. FHIR-kompatibel)

Aktuell ist keine echte Backend-Anbindung vorhanden, aber Platz für zukünftige Erweiterung vorhanden (z. B. mit fetch()/axios).

### 5. Wie sehen Code-Splitting und die Ordnerstruktur aus?
   📦 Code-Splitting:
   Seiten wie AppointmentPage, MedicinePage etc. können über React.lazy() und Suspense dynamisch geladen werden.