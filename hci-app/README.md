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

 Date       | Description                                                                                                           | Author                              |
|------------|-----------------------------------------------------------------------------------------------------------------------|-------------------------------------|
| 22-05-2025 | Initial project setup with Vite, React, Tailwind, ESLint                                                              | Thanh Cong Nguyen, Hong Quan Nguyen |
| 10-06-2025 | Implemented login page and forgot password popup                                                                      | Hong Quan Nguyen                    |
| 10-06-2025 | - Overview dashboard added list of today patients, note, appointment request with sorting. <br/>- Header and Sidebar. | Thanh Cong Nguyen                   |
| 16-06-2025 | Medicine page created with PDF export and prescription logic                                                          | Timothy Hioe                        |
| 18-06-2025 | ️ MyPatient page implemented with treatment timeline and file attachments                                             | Nguyen Vu                           |
| 20-06-2025 | Appointment module added with calendar view and sample patients                                                       | Manh Trung Hoang                    |
