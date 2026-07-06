# AGENTS.md

# Mohadevpur Diary

## Project Overview

Mohadevpur Diary is an offline-first emergency phonebook application built with
Expo SDK 57, React Native, TypeScript, Firebase Firestore and SQLite.

The application is designed to provide fast access to emergency contact
information for the people of Mohadevpur Upazila.

---

# Tech Stack

- Expo SDK 57
- React Native
- Expo Router
- TypeScript
- NativeWind
- Firebase Firestore
- Expo SQLite
- Lucide React Native

---

# Architecture

UI

↓

Repository

↓

SQLite

↓

Sync Service

↓

Firestore

Never access Firestore directly from UI components.

---

# Project Rules

- Always use TypeScript.
- Prefer Functional Components.
- Use Repository Pattern.
- Use SQLite for all reads.
- Firestore is only used for synchronization.
- Never duplicate business logic.
- Avoid inline styles when Tailwind classes can be used.
- Keep components reusable.
- Use async/await instead of Promise chains.
- Keep files small and maintainable.

---

# Folder Structure

app/ Navigation and Screens

src/components/ Reusable UI Components

src/database/ SQLite Database & Repositories

src/services/ Firebase Services & Sync

src/config/ Static Configurations

src/types/ Type Definitions

assets/ Images, Fonts, Icons

---

# Database Rules

Categories

Firestore

↓

SQLite

↓

Repository

↓

UI

Contacts

Firestore

↓

SQLite

↓

Repository

↓

UI

Notices

Firestore

↓

SQLite

↓

Repository

↓

UI

---

# Coding Style

- Use descriptive variable names.
- Use PascalCase for Components.
- Use camelCase for variables.
- Keep imports organized.
- Remove unused imports.
- Avoid hardcoded strings when possible.
- Prefer reusable functions.

---

# Performance Rules

- Minimize re-renders.
- Use FlatList for long lists.
- Cache data in SQLite.
- Read only from SQLite.
- Sync only when necessary.

---

# Future Features

- Search
- Favorites
- Recent Calls
- Pull-to-Refresh Sync
- Background Sync
- Version Checker
- Settings
- About
- Analytics

---

# Maintainer

Rezaul Karim

Email: rezaulkarim3162@gmail.com

Website: https://rezaul360.netlify.app

GitHub: https://github.com/rezaul360
