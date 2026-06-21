# ColorLearn

An accessible, gamified web app that helps color-blind users learn and associate colors through interactive quizzes, rich explanations, and real-world visual examples.

---

## 🖼️ Preview

### Home Page
![Quiz Interface](./src/images/colearn4.png)

### Quiz Interface
![Quiz Interface](./src/images/colearn1.png)

### Quiz Answer and Explanation
![Result Page Dark Mode](./src/images/colearn2.png)

### Quiz Controls by Admin
![Result Page Dark Mode](./src/images/colearn3.png)

### Guess the Ohm Game
![Quiz Interface](./src/images/colearn5.png)

### Compose the Ohm Game
![Quiz Interface](./src/images/colearn6.png)

### Resistor Guidance
![Quiz Interface](./src/images/colearn7.png)

---

## 🧠 About

ColorLearn was built with accessibility at its core. Every piece of information is conveyed through text labels, descriptions, and structured layouts — never relying on color alone. This makes it an ideal learning tool for users with color vision deficiency (CVD), while remaining intuitive for everyone else.

### Key Principles

- All quiz answers are text labels, not color swatches  
- Results include hex codes, written descriptions, and real-world image examples  
- High-contrast UI that meets WCAG accessibility guidelines  
- Full dark mode support with system preference detection  

---

## ✨ Features

### 🎯 Interactive Quiz

- Randomized color identification questions  
- 4 multiple-choice text answers per question  
- Large, clearly labeled color swatch display  
- Instant navigation to detailed answer breakdown  

---

### 📖 Rich Answer Explanations

- Correct color name and hex code display  
- Detailed written description of the color  
- Real-world image gallery showing where the color appears  
- Clear correct/incorrect feedback (never color-dependent)  

---

### 🏆 XP & Scoring System

- Earn XP points for every answer  
- Streak bonuses for consecutive correct answers  
- Best streak tracking  
- Accuracy percentage calculated in real-time  
- Progress persisted in localStorage  

---

### 🌙 Dark Mode

- One-click toggle in the navbar  
- Remembers preference in localStorage  
- Detects OS-level dark mode preference on first visit  
- Smooth 200ms transitions across all surfaces  

---

### 🔐 Admin Dashboard

- Protected admin panel with Supabase Auth  
- Full CRUD for colors (name, hex, description)  
- Full CRUD for quizzes (question, options, correct answer)  
- Image upload to Supabase Storage with color linking  
- Image gallery management with delete functionality  
- Modal-based forms with live color preview  

---

## 🛠️ Tech Stack

| Layer        | Technology               | Purpose                                  |
|--------------|------------------------|------------------------------------------|
| Framework    | React 19.2              | UI components & state management         |
| Build Tool   | Vite 8                  | Fast HMR & optimized production builds   |
| Routing      | React Router v7         | Client-side SPA routing                  |
| Styling      | Tailwind CSS v4         | Utility-first styling with CSS variables |
| Dark Mode    | Tailwind @custom-variant| Class-based dark mode theming            |
| Backend      | Supabase                | Database, Auth, and Storage              |
| Database     | PostgreSQL              | Relational data with RLS policies        |
| Auth         | Supabase Auth           | Email/password admin authentication      |
| Storage      | Supabase Storage        | Image hosting with public URLs           |
| Hosting      | Netlify                 | Static deployment with SPA redirects     |
| Font         | DM Sans                 | Clean and accessible typography          |

---

## 🗄️ Database Schema

### colors

| Field        | Type        | Description              |
|--------------|------------|--------------------------|
| id           | UUID (PK)  | Unique identifier        |
| name         | TEXT       | Color name               |
| hex          | TEXT       | Hex code                 |
| description  | TEXT       | Color explanation        |
| created_at   | TIMESTAMPTZ| Timestamp                |

---

### color_images

| Field        | Type        | Description                        |
|--------------|------------|------------------------------------|
| id           | UUID (PK)  | Unique identifier                  |
| color_id     | UUID (FK)  | Reference to colors.id             |
| image_url    | TEXT       | Public image URL                   |
| label        | TEXT       | Example label (e.g. "Apple")       |
| created_at   | TIMESTAMPTZ| Timestamp                          |

---

### quizzes

| Field          | Type        | Description                      |
|----------------|------------|----------------------------------|
| id             | UUID (PK)  | Unique identifier                |
| question       | TEXT       | Quiz question                    |
| color_id       | UUID (FK)  | Reference to colors.id           |
| options        | JSONB      | Array of answer options          |
| correct_answer | TEXT       | Correct answer                   |
| created_at     | TIMESTAMPTZ| Timestamp                        |

---

## 📁 Notes

- Store preview images in `/public/images/`
- Do NOT use `/src/images/` for production builds
- All dynamic images (quiz examples) should come from Supabase Storage

---

## 🚀 Deployment

- Deploy using Netlify
- 
---

## 📄 License

© 2026 Paul Bimo. All rights reserved.

This project is for educational and demonstration purposes.