# Notes App UI — React Native + Expo

A modern and responsive Notes App UI built using React Native and Expo.  
This project was created as part of a mobile UI assignment focused on React Native fundamentals, responsive layouts, dark/light theme handling, and clean mobile interface design.

---

# Features

## Notes Listing Screen

- Scrollable notes list using `FlatList`
- Search input field
- Interactive note cards using `Pressable`
- Dark / Light mode toggle
- Clean card-based UI layout
- Responsive spacing and typography

---

## Note Editor Screen

- Note title input
- Multiline note content editor
- Save and Back buttons
- `KeyboardAvoidingView` support
- Premium header using `ImageBackground`
- Comfortable writing experience

---

# React Native Concepts Used

- `FlatList`
- `Pressable`
- `TextInput`
- `KeyboardAvoidingView`
- `ImageBackground`
- `useColorScheme()`
- `useWindowDimensions()`
- `StyleSheet.create()`
- Responsive UI design
- Theme handling

---

# Responsive Design

The application adapts dynamically for:

- phones
- tablets
- different screen sizes

using:

```js
useWindowDimensions();
```

---

# Theme Support

The app supports:

- Dark Mode
- Light Mode

using:

```js
useColorScheme();
```

and custom theme objects for dynamic styling.

---

# Tech Stack

- React Native
- Expo
- JavaScript
- Expo Vector Icons

---

# Screenshots

## Notes Listing Screen

![Notes Screen](<WhatsApp Image 2026-05-12 at 4.55.15 PM.jpeg>)

---

## Dark Mode UI

![Dark Mode](<WhatsApp Image 2026-05-12 at 4.55.17 PM.jpeg>)

---

## Note Editor Screen

![Editor Screen](<WhatsApp Image 2026-05-12 at 4.55.18 PM (1).jpeg>)

---

## Responsive Layout

![Responsive Layout](<WhatsApp Image 2026-05-12 at 4.55.18 PM.jpeg>)

---

## Demo video link
[Demo Video](https://youtube.com/shorts/qogZhNv-Sak)

---

# Installation

Clone the repository:

```bash
git clone <your-repository-link>
```

Install dependencies:

```bash
npm install
```

Start Expo server:

```bash
npx expo start
```

---

# Assignment Objectives Covered

- React Native core components
- Layout building
- Responsive mobile UI
- Theme handling
- Input handling
- Clean styling practices
- Keyboard handling
- Modern UI design

---

# Author

Developed by Kavya Bagde using React Native and Expo.
