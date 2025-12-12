# UI Overhaul and SCSS Migration

This document details the transition from Vanilla CSS to SCSS and the implementation of a premium "Glassmorphism" design.

## Objectives
*   Migrate the project to use SASS (SCSS) for better style management.
*   Implement a "premium" look and feel using animations and modern design patterns.
*   Centralize style variables and mixins.

## Changes Made

### 1. Technology Upgrade
*   **Dependency**: Installed `sass` as a development dependency.
    *   Command: `npm install -D sass`

### 2. Architecture Changes
*   **Folder Structure**: Created a new `frontend/src/styles/` directory to house SCSS files.
*   **Removed Files**: Deleted legacy `App.css`, `index.css`, and `components/FileUpload.css`.

### 3. File Breakdown

#### `variables.scss`
*   **Purpose**: Central source of truth for design tokens.
*   **Contents**:
    *   **Colors**: Defined a primary indigo theme (`#6366f1`) and dark mode background (`#0f172a`).
    *   **Mixins**: Created a `@mixin glass-card` to easily apply the glassmorphism effect (backdrop-filter + translucency).

#### `main.scss`
*   **Purpose**: Global application styles.
*   **Key Styles**:
    *   Replaced the default white background with a dark, gradient-rich background.
    *   Centered the application content vertically and horizontally.

#### `FileUpload.scss`
*   **Purpose**: Component-specific styles for the File Upload feature.
*   **Design Features**:
    *   **Glassmorphism**: App containers use the glass card mixin.
    *   **Interactive Elements**: Dashed upload area reacts to hover states with animations.
    *   **Feedback**: Buttons and icons have transition effects.
    *   **Animations**: Success state and file info appear with a `fadeIn` animation.

### 4. Integration
*   Updated `App.jsx` to import `styles/main.scss`.
*   Updated `FileUpload.jsx` to import `styles/FileUpload.scss`.
*   Added `className="icon"` and other markup changes to `FileUpload.jsx` to support the new styling structure.
