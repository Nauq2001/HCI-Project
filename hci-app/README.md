# Medical Dashboard

The Doctor Dashboard is a responsive web-based medical management system designed for clinics and healthcare professionals. It allows users to log in, manage appointments, view and edit patient data, generate prescriptions, and handle notes – all in an intuitive and modern UI. 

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
src/
├── assets/           # Images, logos, icons
├── components/       # Reusable UI components
│   ├── Header.jsx
│   └── Sidebar.jsx
├── pages/            # Feature-specific screens
│   ├── Login/        → LoginPage, ForgotPasswordPopup
│   ├── Appointment/  → Calendar-based appointment system
│   ├── MyPatient/    → Patient detail view, treatment timeline
│   ├── Medicine/     → Medicine selection + prescription PDF
│   └── Overview/     → Main dashboard with stats and notes
├── router/           # Application routing (if present)
├── App.jsx / main.jsx → Entry point and root component
```
### Features Summary

- Secure login with email & password
- Appointment management with time slots and status
- Patient details with treatment history and downloadable documents
- Medicine prescription and dynamic PDF export
- Add, edit, and delete notes per patient
- Light & Dark mode support



### Technologies Used

| Purpose            | Stack / Tools                        |
|--------------------|--------------------------------------|
| Frontend Framework | React.js                             |
| Styling            | Tailwind CSS                         |
| Routing            | React Router DOM                     |
| PDF Generation     | jsPDF                                |
| Icons              | lucide-react, react-icons            |
| State Management   | React Hooks (`useState`, `useEffect`)|
| Build Tool         | Vite                                 |
| Data Storage       | localStorage (simulated backend)     |


### Realease Notes

| Version   | Date       | Description                                                                                                       | Author                              |
|-----------|------------|-------------------------------------------------------------------------------------------------------------------|-------------------------------------|
| `v1.0.0`  | 22.05.2025 | Project initialized with React, Tailwind CSS, Vite and ESLint setup                                               | Thanh Cong Nguyen, Hong Quan Nguyen |
| `v1.1.0`  | 30.05.2025 | Login system added, including Forgot Password popup, Routing                                                      | Hong Quan Nguyen                    |
| `v1.2.0`  | 05.06.2025 | - Overview dashboard added list of today patients, note, appointment request with sorting.  <br/>- Header and Sidebar. | Thanh Cong Nguyen                   |
| `v1.3.0`  | 10.06.2025 | Medicine page created with PDF export and prescription logic                                                      | Timothy Hioe                        |
| `v1.4.0`  | 11.06.2025 | MyPatient page implemented with treatment timeline and file attachments                                           | Nguyen Vu                           |
| `v1.5.0`  | 14.06.2025 | Appointment module added with calendar view and sample patients                                                   | Manh Trung Hoang                    |
| `v1.6.0`  | 18.06.2025 | Dark mode support, improved UI polish, code cleanup and animations, documentation improvements                    | Thanh Cong Nguyen, Hong Quan Nguyen |
