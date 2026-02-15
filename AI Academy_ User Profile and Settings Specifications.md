# AI Academy: User Profile and Settings Specifications

## 1. User Profile Management

**Objective:** To allow users to personalize their identity on the platform and manage their account information.

### 1.1. Profile Page

A dedicated "Profile" page will be accessible from the user dropdown menu. This page will be divided into two main sections: Public Profile and Account Information.

### 1.2. Public Profile

This section contains information that may be visible to other users in community features (e.g., forums, leaderboards).

- **Profile Picture:**
  - Users can upload a profile picture (JPG, PNG, max 5MB).
  - The image will be cropped to a circle and resized to standard dimensions (e.g., 200x200).
  - A default avatar will be used if no picture is uploaded.
- **Username:**
  - A unique, publicly visible username.
  - Can be changed, but must be unique.
  - Validation rules: 3-20 characters, alphanumeric and underscores only.
- **Nickname/Display Name:**
  - A non-unique name that is displayed throughout the platform (e.g., in comments, on certificates).
  - Can be changed at any time.

### 1.3. Account Information

This section contains private information for account management.

- **Primary Email:**
  - The email address used for login and primary communication.
  - Can be changed, but will require email verification of the new address.
- **Secondary Email:**
  - An optional backup email address for account recovery.
  - Can be added or changed, with email verification required.

### 1.4. Implementation Details

- **Database:** The `users` table will be updated to include fields for `profile_picture_url`, `username`, `nickname`, and `secondary_email`.
- **API:** New endpoints will be created under `/api/profile` to handle updating these fields.
- **File Storage:** Profile pictures will be stored in an Amazon S3 bucket.

## 2. Application Settings

**Objective:** To provide users with options to customize their user experience and improve accessibility.

### 2.1. Settings Page

A dedicated "Settings" page will be accessible from the user dropdown menu. This page will be organized into sections for Appearance, Accessibility, and Language.

### 2.2. Appearance Settings

- **Theme:**
  - Options: Light, Dark, System (default).
  - The selected theme will be applied instantly across the entire application.
  - The user's preference will be saved in `localStorage` and synced with their user profile in the database.
- **Font Size:**
  - Options: Small, Medium (default), Large.
  - This will adjust the base font size of the application content, improving readability.

### 2.3. Accessibility Settings

- **High Contrast Mode:**
  - A toggle switch (On/Off) that applies a high-contrast color scheme to the UI.
  - This will improve visibility for users with low vision.

### 2.4. Language Settings

- **Interface Language:**
  - A dropdown menu to select the display language for the user interface.
  - Supported languages: English (default), Spanish, Chinese (Simplified), Portuguese, Russian.
  - The selected language will be saved to the user's profile and used to load the appropriate translation files.

### 2.5. Implementation Details

- **Internationalization (i18n):** We will use a library like `i18next` or `react-i18next` to manage translations.
- **Translation Files:** JSON files will be created for each supported language, containing key-value pairs for all UI strings.
- **State Management:** User settings will be stored in the user's profile in the database and also cached in `localStorage` for instant application.
- **CSS Variables:** Theme and font size changes will be implemented using CSS variables to allow for easy and efficient theme switching.
