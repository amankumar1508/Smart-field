<div align="center">
  <h1>📱 Smart Field Survey & Inspection App</h1>
  <p><strong>A production-ready React Native application for comprehensive field data collection and management.</strong></p>
  
  [![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactnative.dev/)
  [![Expo](https://img.shields.io/badge/expo-1C2024?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev/)
  [![JavaScript](https://img.shields.io/badge/javascript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/)
</div>

---

## 🎯 Project Objective

To build a complete React Native application utilizing Expo APIs (Camera, Contacts, Location, Clipboard) with Expo Router, Bottom Tabs, Drawer Navigation, reusable components, and a premium modern glassmorphism UI design.

---

## 📁 Folder Structure

Here is an overview of the core architectural structure of the application:

```text
📦 SurveyApp
 ┣ 📂 app
 ┃ ┣ 📂 (drawer)                  # Drawer Navigation Group
 ┃ ┃ ┣ 📂 (tabs)                  # Bottom Tabs Navigation Group
 ┃ ┃ ┃ ┣ 📜 _layout.jsx           # Configures Bottom Tabs
 ┃ ┃ ┃ ┣ 📜 index.jsx             # Module 1: Dashboard 
 ┃ ┃ ┃ ┣ 📜 new-survey.jsx        # Module 2: Create Survey Form
 ┃ ┃ ┃ ┣ 📜 history.jsx           # Module 8: Survey History
 ┃ ┃ ┃ ┗ 📜 profile.jsx           # User Profile Screen
 ┃ ┃ ┣ 📜 _layout.jsx             # Configures Drawer Menu
 ┃ ┃ ┣ 📜 camera.jsx              # Module 3: Camera & Photo Capture
 ┃ ┃ ┣ 📜 clipboard.jsx           # Module 6: Clipboard Utilities
 ┃ ┃ ┣ 📜 contacts.jsx            # Module 5: Device Contacts Integration
 ┃ ┃ ┣ 📜 location.jsx            # Module 4: GPS Location Tracking
 ┃ ┃ ┣ 📜 settings.jsx            # Settings Screen
 ┃ ┃ ┗ 📜 survey.jsx              # Drawer redirect to New Survey
 ┃ ┣ 📜 _layout.jsx               # Root Navigation & Context Provider
 ┃ ┗ 📜 survey-preview.jsx        # Module 7: Final Preview & Submission
 ┣ 📂 assets                      # Icons, fonts, and splash screens
 ┣ 📂 context
 ┃ ┗ 📜 SurveyContext.jsx         # Global State Management (AsyncStorage)
 ┣ 📜 app.json                    # Expo Configuration
 ┗ 📜 package.json                # Project Dependencies
```

---

## 🛠️ What Is Used Here? (Tech Stack & APIs)

### Core Technologies
- **React Native:** Used for rendering native cross-platform UI components.
- **Expo SDK 54:** Used as the primary framework to simplify native API integrations.
- **Expo Router:** Used for file-based routing, handling complex nested structures like Drawers wrapping Bottom Tabs.
- **Context API:** Used for global state management to maintain the "current survey draft" across multiple separate screens without prop drilling.
- **AsyncStorage:** Used for persisting the survey history locally so data is not lost when the app closes.

### Expo APIs Integrated
1. **`expo-camera`:** Powers the photo capturing module. Utilized for taking timestamped images of inspection sites.
2. **`expo-location`:** Used to fetch real-time GPS coordinates (Latitude & Longitude) with accuracy metrics.
3. **`expo-contacts`:** Scans the device's address book allowing the user to seamlessly attach a client's phone number to a survey.
4. **`expo-clipboard`:** Allows one-tap copying of generated Survey IDs, GPS coordinates, and contact numbers.

### UI / UX Concepts
- **Hooks:** Extensive use of `useState` (local component state) and `useEffect` (side-effects like fetching permissions on mount).
- **Core Components:** `ScrollView` (scrollable forms), `FlatList` (optimized rendering for history & contacts), `TextInput` (data entry), `ActivityIndicator` (loading states), and `RefreshControl` (pull-to-refresh).
- **Styling:** Premium aesthetic utilizing `StyleSheet.create`, incorporating custom shadows (`elevation`), rounded corners (`borderRadius`), and dynamic active/inactive states.

---

## 🚀 Features Breakdown

*   **📊 Module 1 - Dashboard:** Welcome screen, student details, today's survey count, quick action cards, custom app header, and a summary of recent surveys.
*   **📝 Module 2 - Create Survey:** Form with validation for required fields like Site Name, Client Name, Description, Priority, and Date. Contains quick-action attachment buttons.
*   **📷 Module 3 - Camera:** Request permissions, capture photos, preview images, display capture time, retake/delete photos with confirmation alerts, and loading indicators.
*   **📍 Module 4 - Location:** Request permissions, display Latitude & Longitude, display accuracy, refresh location, and copy current location to clipboard with success alerts.
*   **👥 Module 5 - Contacts:** Request permissions, fetch and search device contacts, contact counter, pull-to-refresh, contact avatars, copy contact numbers, and handle empty states.
*   **📋 Module 6 - Clipboard:** Copy survey IDs, copy contact numbers, copy current locations, paste notes, and clear clipboard data.
*   **🔍 Module 7 - Survey Preview:** Consolidates all data (Site Details, Client, Photo, Contact, Location, and Notes) for final review, editing, and submission.
*   **📚 Module 8 - Survey History:** Display surveys using `FlatList`, view survey details, search history, filter by priority, and delete surveys with confirmation.

---

## ⚙️ Setup & Installation

To run this project locally on your machine:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/amankumar1508/Smart-field.git
   ```
2. **Navigate into the directory:**
   ```bash
   cd Smart-field
   ```
3. **Install dependencies:**
   ```bash
   npm install
   ```
4. **Start the Expo server:**
   ```bash
   npx expo start -c
   ```
5. **Run on Device:** Download the *Expo Go* app on your iOS or Android device and scan the QR code presented in your terminal.
