# CareFlow – Patient Care Dashboard

CareFlow is a lightweight, single‑page web application that demonstrates
how modern web technologies can be used to visualise and manage a small
set of patient data.  It is built using standards‑based HTML,
CSS and vanilla JavaScript with no external dependencies.  The app is
responsive by design and adapts to both mobile and desktop layouts.

## Features

* **Responsive Navigation** – A collapsible sidebar provides navigation
  items such as Dashboard, Patients, Appointments and more.  On
  mobile the sidebar hides behind a hamburger icon and slides into
  view when needed.

* **Searchable Patient List** – Patients are displayed in a table
  which can be filtered by name or condition via the search box in the
  top bar.  The list updates dynamically as you type.

* **Add New Patient** – A modal form lets you add a new patient by
  entering their name, age, condition and admission date.  The form
  validates inputs and updates the table and summary cards once
  submitted.

* **Summary Cards** – At the top of the main area three cards show
  counts of total patients, active care plans and upcoming
  appointments.  These figures update automatically when patients are
  added.

* **Clean, Calm Design** – The colour palette draws inspiration from
  healthcare: blues convey trust and professionalism while warm
  accents emphasise important actions.  Ample white space and clear
  typography keep the interface uncluttered.

## Getting Started

To run CareFlow locally simply open `index.html` in your favourite
browser.  All assets are self‑contained and no build process is
required.

```
git clone https://github.com/YOUR_USERNAME/careflow-app.git
cd careflow-app
# open index.html using your browser or a simple HTTP server
```

## Structure

```
careflow-app/
├─ index.html       – markup for the application
├─ style.css        – styling and responsive layout
├─ script.js        – client‑side behaviour
└─ README.md        – this file
```

## License

This project is provided for demonstration purposes under the MIT
License.  Feel free to adapt and extend it for your own use.