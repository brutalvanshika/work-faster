# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**WorkFaster** is a Pomodoro timer desktop application built with React, TypeScript, and Electron. It helps users manage work sessions (25 minutes) and break periods (5 minutes) with visual feedback, encouragement messages, and audio notifications.

## Technology Stack

- **React 19.2.0** with TypeScript
- **Electron 39.0.0**: Desktop application framework
- **electron-builder 26.0.12**: For packaging desktop apps
- **Testing**: Jest + React Testing Library
- **Build Tool**: react-scripts (Create React App)

## Development Commands

### Running the Application

**Web Development Mode:**
```bash
npm start
```
Starts development server at http://localhost:3000 with hot reloading.

**Electron Desktop Mode:**
```bash
npm run electron
```
Launches the Electron desktop application (requires a production build first).

**Full Desktop Development Workflow:**
```bash
npm run build && npm run electron
```
Builds the React app and launches it in Electron.

### Testing
```bash
npm test
```
Runs tests in interactive watch mode using Jest and React Testing Library.

To run tests without watch mode (useful for CI):
```bash
npm test -- --watchAll=false
```

### Building
```bash
npm run build
```
Creates optimized production build in the `build/` folder for Electron to load.

## Project Structure

- **src/index.tsx**: Application entry point, renders the root App component with React.StrictMode
- **src/App.tsx**: Main Pomodoro timer component with work/break mode switching, countdown timer, and encouragement messages
- **src/App.css**: Styling for the timer interface
- **src/App.test.tsx**: Tests for the App component
- **src/assets/**: Images, GIFs, and audio files for the timer UI
  - Work/break button images (normal and clicked states)
  - Animated GIFs (idle, work, break states)
  - Audio notification (meow.mp3)
  - Control buttons (play, reset, close)
- **src/custom.d.ts**: TypeScript declarations for importing image and audio assets
- **public/electron.js**: Electron main process configuration
  - Creates frameless 400x400 window
  - Configures security settings (context isolation, preload script)
  - Handles IPC communication for app closing
- **public/preload.js**: Preload script for secure IPC communication between Electron and React
- **public/**: Static assets and HTML template

## Application Features

### Timer Modes
- **Work Mode**: 25-minute focused work sessions
- **Break Mode**: 5-minute rest periods

### UI Features
- Visual state feedback with animated GIFs (idle, working, break)
- Cycling encouragement messages during active sessions
  - Work messages: "You Can do it!", "I believe in you!", etc.
  - Break messages: "Stay hydrated!", "Stretch your legs!", etc.
- Audio notification (meow sound) when timer completes
- Play/Reset toggle button
- Frameless desktop window with custom close button
- Background color change when timer is running

### Electron Integration
- Frameless window design (no native title bar)
- Hidden menu bar for clean UI
- IPC communication for closing the app
- Secure context isolation with preload script

## TypeScript Configuration

The project uses strict TypeScript settings:
- Strict mode enabled
- Target: ES5
- JSX: react-jsx (new JSX transform)
- Force consistent casing in file names
- Custom declarations for asset imports (.png, .gif, .mp3)
