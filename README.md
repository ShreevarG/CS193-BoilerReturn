# BoilerReturn

A simple lost-and-found platform for Purdue University students.

## The Problem

Purdue students often rely on group chats, social media, and word of mouth to report lost belongings. BoilerReturn aims to provide a centralized platform where students can report lost or found items, browse existing reports, and reconnect belongings with their owners.

## How It Works

BoilerReturn is a React-based web application that allows users to:

- Report lost or found items through a form with input validation.
- Browse active lost-and-found listings.
- View individual item details and contact information.
- Mark items as successfully recovered.
- Save reports and recovery statuses using LocalStorage.

React Router handles navigation between pages, while React state manages item reports. LocalStorage ensures that reports persist after refreshing or reopening the website.

### System Diagram

![System Diagram](./System-Diagram.png)

## Tech Stack

- **Languages:** HTML, CSS, JavaScript
- **Libraries:** React, React Router, React Hook Form
- **Development Tools:** Vite, npm, ESLint
- **Data Storage:** Browser LocalStorage
- **Version Control:** Git and GitHub
- **Design Tool:** Draw.io

### Prerequisites

- [Node.js](https://nodejs.org/)
- [Git](https://git-scm.com/)

### Setup Instructions

1. Clone the repository:

   ```bash
   git clone https://github.com/ShreevarG/CS193-BoilerReturn.git
   ```

2. Navigate to the project directory:

   ```bash
   cd CS193-BoilerReturn
   ```

3. Install the required dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the URL displayed in the terminal, usually:

   ```text
   http://localhost:5173
   ```

### Example Input and Output

Navigate to the Report Item page and enter the following information (for example):

Report Type - Lost
Item Name - AirPods
Category - Electronics
Description - White AirPods with charging case
Location - WALC
Date - November 28, 2026
Contact Email - student@example.com

After submitting the report, the item appears on the Browse Items page. Users can view its complete details and contact information.

The report remains available after refreshing the page. Once marked as recovered, it is removed from the active listings.

### Screenshots

**Homepage**

![Homepage](./screenshots/homepage.png)

**Reporting Form**

![Reporting Form](./screenshots/report-form.png)

**Item Listings**

![Item Listings](./screenshots/listings.png)

**Item Details**

![Item Details](./screenshots/item-details.png)

### MVP Development

- [x] Set up GitHub repository and React environment using Vite.
- [x] Build homepage, navigation bar, and basic CSS styling.
- [x] Create lost/found item reporting form with input validation.
- [x] Implement item listings and individual item detail views.
- [x] Implement LocalStorage to persist reported items.
- [x] Add item recovery functionality.
- [x] Test functionality, fix bugs, and polish the UI.
- [x] Complete project documentation and video walkthrough.

### Future Improvements

- [ ] Purdue student authentication.
- [ ] Centralized database for sharing reports across devices.
- [ ] Email notifications.
- [ ] Interactive campus map.

## Current Limitations

BoilerReturn uses LocalStorage rather than a centralized database. Reports are therefore stored in the user's browser and are not shared across different users or devices. Authentication is also outside the scope of the current MVP. There is also scope for misuse.

## Demo

https://www.loom.com/share/5b88649ef8e6450098eaf0c35595036b

## Project Documentation

- [Eisenhower Matrix](./Eisenhower-Matrix.pdf)
- [System Diagram](./System-Diagram.png)