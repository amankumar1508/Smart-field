# Smart Field Survey & Inspection App

A complete React Native application built with Expo to manage field surveys and inspections. This project leverages various device capabilities via Expo APIs, wrapped in a modern, responsive UI.

## Features

- **Module 1 - Dashboard:** Welcome screen, student details, today's survey count, quick action cards, custom app header, and a summary of recent surveys.
- **Module 2 - Create Survey:** Form with validation for required fields like Site Name, Client Name, Description, Priority, and Date.
- **Module 3 - Camera:** Request permissions, capture photos, preview images, display capture time, retake/delete photos with confirmation alerts, and loading indicators.
- **Module 4 - Location:** Request permissions, display Latitude & Longitude, display accuracy, refresh location, and copy current location to clipboard with success alerts.
- **Module 5 - Contacts:** Request permissions, fetch and search device contacts, contact counter, pull-to-refresh, contact avatars, copy contact numbers, and handle empty states.
- **Module 6 - Clipboard:** Copy survey IDs, copy contact numbers, copy current locations, paste notes, and clear clipboard data.
- **Module 7 - Survey Preview:** Consolidates all data (Site Details, Client, Photo, Contact, Location, and Notes) for final review, editing, and submission.
- **Module 8 - Survey History:** Display surveys using `FlatList`, view survey details, search history, filter by priority, and delete surveys with confirmation.

## Navigation Structure

The app utilizes a dual-navigation system via **Expo Router**:
- **Bottom Tabs:** Dashboard, New Survey, History, Profile
- **Drawer:** Dashboard, Survey, Camera, Contacts, Location, Clipboard, Settings

## Technologies & Core Concepts

- **Framework:** React Native / Expo (SDK 54)
- **State Management:** React Context API & AsyncStorage
- **Core Components:** `View`, `Text`, `Image`, `Button`, `Pressable`, `FlatList`, `ScrollView`, `TextInput`, `Alert`, `ActivityIndicator`, `RefreshControl`
- **Hooks:** `useState`, `useEffect`
- **Expo APIs:**
  - `expo-camera`
  - `expo-contacts`
  - `expo-location`
  - `expo-clipboard`

## Setup & Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/amankumar1508/Smart-field.git
   ```
2. Navigate into the project folder:
   ```bash
   cd Smart-field
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the Expo development server:
   ```bash
   npx expo start -c
   ```
