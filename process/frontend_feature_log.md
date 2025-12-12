# Frontend Implementation: File Upload Feature

This document details the implementation of the File Upload component in the React frontend.

## Overview
A reusable `FileUpload` component was created to handle folder selection, validation, and submission states.

## Component Details
**Path**: `frontend/src/components/FileUpload.jsx`
**Styles**: `frontend/src/components/FileUpload.css`

### Features Implemented
1.  **Folder Selection**:
    *   Used the `webkitdirectory` and `directory` attributes on the file input to allow users to select entire folders.
    *   **Note**: The attribute is strictly non-standard but widely supported.

2.  **Size Validation (5MB Limit)**:
    *   The component calculates the total size of all files within the selected folder.
    *   **Limit**: 5MB (5 * 1024 * 1024 bytes).
    *   **Behavior**: If the total size exceeds the limit, an error message is displayed, and the selection is cleared.

3.  **UI States**:
    *   **Initial**: "Upload your file" heading and a "Select folder" area.
    *   **Selected**: Displays the folder name (or "Selected Items").
    *   **Submitted**:
        *   The "Submit" button changes to a green "Submitted" button.
        *   Displays the selected folder name.
        *   Shows an "x" (remove) button to clear the selection and reset the state.

4.  **Integration**:
    *   The component was imported and added to `App.jsx`, replacing the default Vite boilerplate.
    *   Global styles in `App.css` were updated to center the component on the screen.

## Technical Decisions
*   **Component Structure**: Used a functional component with `useState` to manage file, error, and submission states.
*   **Styling**: Used separate CSS file for component-specific styles (`FileUpload.css`) to keep concerns separated.
*   **File Extension**: Used `.jsx` as the project was initialized with the standard JS template, ensuring compatibility.
