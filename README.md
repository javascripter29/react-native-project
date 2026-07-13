## 📱 Article Feed Mobile App

An Expo React Native application that presents a clean article feed with detail screens, custom fonts, and a dark/light theme switcher. Built as a compact mobile project that demonstrates practical UI composition, navigation, form handling, and state management.

## ✨ Highlights

- 📰 Article feed with image cards, titles, and short previews
- 🔎 Detail screen for reading the full article content
- ➕ Modal form for adding new articles
- 🌗 Dark and light theme switching with React Native Paper
- 🧭 Stack navigation powered by React Navigation
- 🎨 Custom Montserrat fonts loaded through Expo Font
- 🚀 Expo setup for Android, iOS, and web previews

## 🛠 Tech Stack

- React Native
- Expo
- React Navigation
- React Native Paper
- Formik
- Expo Font
- Expo Splash Screen

## 📂 Project Structure

```text
my-app/
├── App.js                 # App bootstrap, fonts, theme provider
├── navigate.js            # Stack navigation
├── components/
│   ├── Main.js            # Article list, theme toggle, add-article modal
│   ├── Form.js            # Article creation form
│   └── FullInfo.js        # Article detail screen
├── assets/                # Icons, splash image, fonts
├── package.json           # Scripts and dependencies
└── app.json               # Expo configuration
```

## 🚦 Getting Started

```bash
cd my-app
npm install
npm start
```

Run on a target platform:

```bash
npm run android
npm run ios
npm run web
```

## 💼 Why This Project Matters

This project shows the ability to build a functional mobile interface with reusable components, navigation, form-driven user input, theme management, and Expo-based delivery. It is suitable as a portfolio sample for junior React Native roles, freelance mobile UI work, or as a foundation for a larger content/news application.

## 🔮 Possible Improvements

- Persist added articles with local storage or a backend API
- Add validation for article form fields
- Improve localization and text encoding
- Add search, categories, and favorite articles
- Add automated tests for core UI flows

## 👤 Author

Available for React Native, Expo, and frontend development opportunities.
