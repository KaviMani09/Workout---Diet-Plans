# Workout & Diet Plans for a Healthier You

![Logo](Images/logo.png)

## Live 
 **Website**: [https://mk-fitness-workout.netlify.app/]  

A comprehensive web application designed to help users achieve their fitness and nutrition goals. This project provides personalized workout routines, diet plans, a BMR/TDEE calculator, meal tracking, weight progress monitoring, and a database of healthy diet foods. Built with HTML, CSS, and JavaScript, it emphasizes user-friendly interfaces and local data persistence for offline use.

## Features

### Core Functionality
- **Personalized Calculators**: BMR (Basal Metabolic Rate) and TDEE (Total Daily Energy Expenditure) calculations using Mifflin St Jeor, Revised Harris-Benedict, and Katch-McArdle formulas.
- **Customer Profile Management**: Store, view, edit, and delete user profiles (name, gender, age, weight, height, activity level) with filtering by name and age.
- **Weight Progress Tracker**: Log weight entries, visualize progress with interactive charts (Chart.js), and track toward goals (e.g., 60kg).
- **Meal Tracker**: Log daily meals by date, including meal type, menu, macros (calories, protein, carbs, fats), and time. Features editing, deletion, search, date-range filtering, and totals.
- **Diet Foods Database**: Over 100+ healthy food entries with nutritional breakdowns (per 100g/serving), images, and search functionality. Categories include greens, fruits, vegetables, proteins, carbs, and dairy.
- **Contact Form**: Simple inquiry form for user feedback.

### User Experience
- **Responsive Design**: Mobile-first layout with media queries for tablets and desktops.
- **Theme Support**: Light/dark mode toggle via CSS variables and localStorage.
- **Data Persistence**: All user data (profiles, meals, weight logs) saved locally in the browser's localStorage.
- **Export/Import**: JSON export for meal data backups.
- **Accessibility**: ARIA labels, semantic HTML, and keyboard navigation.

### Pages
- **Home (index.html)**: Hero video, about section, features, calculator, progress tracker, contact.
- **Diet Foods (foods.html)**: Searchable food database with nutrition tables.
- **Meal Tracker (workout.html)**: Form-based meal logging with dynamic tables.

## Tech Stack

| Category       | Technologies/Tools                  |
|----------------|-------------------------------------|
| **Frontend**   | HTML5, CSS3, Vanilla JavaScript (ES6+) |
| **Styling**    | Custom CSS, Tailwind CSS (CDN), Google Fonts (Josefin Sans), Media Queries |
| **Libraries**  | Chart.js (for progress charts), Font Awesome (icons) |
| **Storage**    | localStorage (no backend required) |
| **Other**      | Responsive navigation, form validation, utility functions for DOM/input handling |

## Installation

1. **Clone or Download**:
   - Download the project files from the repository.
   - Or clone via Git: `git clone <repo-url>`.

2. **Folder Structure**:
   ```
   project-root/
   ├── index.html          # Home page
   ├── foods.html          # Diet foods database
   ├── workout.html        # Meal tracker
   ├── Css/
   │   ├── styles.css      # Main styles
   │   └── media.css       # Responsive media queries
   ├── Js/
   │   └── script.js       # Core JavaScript logic
   └── Images/             # Assets (logo, food images, hero video)
       ├── logo.png
       ├── Home Video.mp4
       └── [food images...]
   ```

3. **Run Locally**:
   - Open `index.html` in any modern web browser (Chrome, Firefox, Safari).
   - No server required—static site works offline after initial load.
   - For development: Use a local server (e.g., VS Code Live Server extension) to avoid CORS issues with assets.

## Usage

### Quick Start
1. Navigate to the home page and use the BMR/TDEE calculator to set up a profile.
2. Log your weight in the progress tracker to visualize changes.
3. Explore diet foods for meal ideas.
4. Use the meal tracker to log daily intake and monitor macros.

### Key Interactions
- **Unit Switching**: Toggle between metric (kg/cm) and imperial (lbs/ft) in calculators.
- **Form Validation**: Inputs check for valid numbers, positive values, and patterns (e.g., meal menus).
- **Mobile Navigation**: Hamburger menu toggles on small screens.
- **Data Management**: Edit/delete entries; clear forms; export meals as JSON.

### Screenshots
- Hero Section: Engaging video with CTA.
- Calculator: Input form with results table.
- Progress Chart: Line graph of weight over time.
- Foods Page: Grid of cards with nutrition tables.
- Meal Tracker: Collapsible form and dynamic tables.

(Include actual screenshots here if available, e.g., via Markdown image links.)

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/AmazingFeature`.
3. Commit changes: `git commit -m 'Add some AmazingFeature'`.
4. Push to the branch: `git push origin feature/AmazingFeature`.
5. Open a Pull Request.

### Guidelines
- Ensure code is responsive and accessible.
- Add tests for new JavaScript functions (if extending).
- Update documentation for new features.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Built by Manikandan (© 2025).
- Icons: Font Awesome.
- Charts: Chart.js.
- Fonts: Google Fonts (Josefin Sans).
- Inspiration: Fitness tracking apps like MyFitnessPal.

## Contact

For questions or feedback:
- Email: kavimanikandan27@gmail.com
- WhatsApp: +91 78239 99388
- Instagram: [@k._.manikandan](https://www.instagram.com/k._.manikandan)
- LinkedIn: [kavimanikandan09](https://www.linkedin.com/in/kavimanikandan09)

---

*Note: Data is stored locally in your browser. For multi-device sync, consider a future backend integration.*
