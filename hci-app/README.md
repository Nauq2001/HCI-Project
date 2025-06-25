# Medical Dashboard

Ein medizinisches Dashboard zur Verwaltung von Terminen, Patient*innen, Rezepten und Notizen  

---

### Installation
Repository klonen

````bash
git clone https://code.fbi.h-da.de/sthnnguye/hci-project.git
````
#### In das Projektverzeichnis wechseln
````bash
cd hci-project/hci-app
````  
#### Abhängigkeiten installieren
````bash
npm install
````

#### Anwendung starten
````bash
npm run dev
````

### Nutzung

Nach dem Start ist die Anwendung erreichbar unter:
[http://localhost:5173](http://localhost:5173)

### Test-zugangsdaten:
- **E-Mail:** `admin@example.com`
- **Passwort:** `admin123`

### Struktur des Projekts

```
hci-app/
├── node_modules/      # Contains all installed project dependencies
├── src/               # Main source code of the application
│   ├── assets/        # Static assets like images or icons
│   ├── components/    # Reusable UI components (e.g., Header, Sidebar)
│   ├── pages/         # Different application pages (e.g., Login, Appointment)
│   ├── router/        # Routing configuration for navigation

```

### Verwendete Technologien
- **React** + **Vite**
- **Tailwind CSS** für responsives Design
- **React Router** für Navigation
- **localStorage** als Datenspeicher, mock_daten
- **jsPDF** zur PDF-Generierung


| Version   | Date       | Description                                                                                                       | Author                              |
|-----------|------------|-------------------------------------------------------------------------------------------------------------------|-------------------------------------|
| `v1.0.0`  | 22.05.2025 | Project initialized with React, Tailwind CSS, Vite and ESLint setup                                               | Thanh Cong Nguyen, Hong Quan Nguyen |
| `v1.1.0`  | 30.05.2025 | Login system added, including Forgot Password popup, Routing                                                      | Hong Quan Nguyen                    |
| `v1.2.0`  | 05.06.2025 | - Overview dashboard added list of today patients, note, appointment request with sorting.  <br/>- Header and Sidebar. | Thanh Cong Nguyen                   |
| `v1.3.0`  | 10.06.2025 | Medicine page created with PDF export and prescription logic                                                      | Timothy Hioe                        |
| `v1.4.0`  | 11.06.2025 | MyPatient page implemented with treatment timeline and file attachments                                           | Nguyen Vu                           |
| `v1.5.0`  | 14.06.2025 | Appointment module added with calendar view and sample patients                                                   | Manh Trung Hoang                    |
| `v1.6.0`  | 18.06.2025 | Dark mode support, improved UI polish, code cleanup and animations, documentation improvements                    | Thanh Cong Nguyen, Hong Quan Nguyen |
