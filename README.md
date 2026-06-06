# 🧩 Sudoku Solver Web App

[![Live Demo](https://img.shields.io/badge/Live-Demo-success?style=for-the-badge&logo=github)](https://amaldev-ts.github.io/sudoku-solver/)
![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

A powerful and elegant Sudoku Solver web application that instantly solves any valid Sudoku puzzle using the **Backtracking Algorithm**. Enter your puzzle, click solve, and watch the magic happen! 🪄

---

## 🌐 Live Demo

🔗 **[Try It Live](https://amaldev-ts.github.io/sudoku-solver/)**

---

## ✨ Features

### 🎯 Core Features
- 🧩 **Instant Sudoku Solver** — Solves any valid 9x9 puzzle in milliseconds
- ✅ **Input Validation** — Detects duplicate numbers and invalid entries
- 🎨 **Beautiful Dark UI** — Modern design with smooth animations
- 📋 **Example Puzzle** — Load a sample puzzle with one click
- 🗑️ **Clear Board** — Reset the entire grid instantly
- ⌨️ **Arrow Key Navigation** — Move between cells using arrow keys
- 🎨 **Color-Coded Cells** — User inputs in blue, solved cells in green

### 🚀 User Experience
- ⚡ **Lightning Fast** — Solves puzzles in under 1 second
- 🎭 **Smooth Animations** — Pop-in effects for solved cells
- 📱 **Fully Responsive** — Works on mobile, tablet, and desktop
- 🔢 **Number-Only Input** — Auto-restricts to digits 1-9
- 💡 **Smart Feedback** — Success and error messages
- 🎯 **Visual Grid** — Bold borders separate 3x3 boxes

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **HTML5** | Structure and grid layout |
| **CSS3** | Styling, animations & responsive design |
| **JavaScript (Vanilla)** | Backtracking algorithm & logic |

✅ No frameworks  
✅ No dependencies  
✅ Pure frontend code  
✅ Lightweight (~20 KB)

---

## 🧠 How the Algorithm Works

This app uses the **Backtracking Algorithm** to solve Sudoku puzzles:

```
1. Find an empty cell
2. Try numbers 1-9
3. Check if the number is valid:
   - Not in same row
   - Not in same column
   - Not in same 3x3 box
4. If valid → place number → move to next empty cell
5. If no valid number → backtrack to previous cell
6. Repeat until puzzle is solved!
```

### ⚙️ Algorithm Complexity
- **Time:** O(9^m) where m is the number of empty cells
- **Space:** O(m) for recursion stack
- **Average Solve Time:** < 100ms for normal puzzles

---

## 📂 Project Structure

```
sudoku-solver/
│
├── index.html       # Main HTML with 9x9 grid
├── style.css        # Styling and animations
├── script.js        # Backtracking solver logic
└── README.md        # Project documentation
```

---

## 🚀 How to Run Locally

### Method 1: Open Directly
1. Download or clone the repo
2. Double-click `index.html`
3. App opens in your browser ✅

### Method 2: Using Live Server (Recommended)
1. Open the project in **VS Code**
2. Install **Live Server** extension by Ritwick Dey
3. Right-click `index.html` → **Open with Live Server**

### Method 3: Using Terminal

```bash
# Clone the repository
git clone https://github.com/amaldev-ts/sudoku-solver.git

# Go to project folder
cd sudoku-solver

# Run with npx
npx live-server

# OR with Python
python -m http.server 8000
```

Open browser at: `http://localhost:8080`

---

## 🎯 How to Use

1. 🔢 **Enter numbers** (1-9) in the cells you know
2. 📋 OR click **"Load Example"** for a sample puzzle
3. ✅ Click **"Solve"** button
4. 🎉 Watch your puzzle get solved instantly!
5. 🗑️ Click **"Clear"** to reset the board

### 🎮 Keyboard Shortcuts
- **Arrow Keys** — Navigate between cells
- **Numbers 1-9** — Enter values
- **Backspace** — Clear cell

---

## 📸 Features Preview

### Main Interface
Beautiful 9x9 grid with dark theme and pink accents

### Input Mode
User inputs displayed in blue color with highlighted borders

### Solved Mode
Auto-filled cells appear in green with smooth pop-in animation

### Error Detection
Red error message shown for invalid puzzles with duplicate numbers

---

## 🌟 Key Highlights

- ⚡ **Instant Solver** — Solves any puzzle in milliseconds
- 🎨 **Modern UI** — Dark theme with glassmorphism effect
- 📱 **Fully Responsive** — Works on all devices
- 🎭 **Smooth Animations** — Beautiful pop-in effects
- ✨ **Smart Validation** — Detects conflicts before solving
- 🔍 **Visual Feedback** — Color-coded cells for clarity
- ⌨️ **Keyboard Support** — Full navigation with arrow keys
- 🚀 **No Setup** — Works offline, no installation needed

---

## 🧮 Sudoku Rules

Sudoku is a classic logic puzzle with simple rules:

1. 📦 **Fill the 9x9 grid** with numbers 1 to 9
2. 🔢 Each **row** must contain all digits 1-9
3. 🔢 Each **column** must contain all digits 1-9
4. 🔢 Each **3x3 box** must contain all digits 1-9
5. ✅ No number can repeat in any row, column, or box

---

## 🎨 Design Features

- **Color Scheme:** Dark navy background with pink/red accents
- **Typography:** Bold and clear fonts for easy reading
- **Effects:** Smooth hover and focus transitions
- **Cell Colors:**
  - 🔵 **Blue** — User input numbers
  - 🟢 **Green** — Solved cells (auto-filled)
  - 🌸 **Pink Border** — Active/focused cell
- **3x3 Box Separation:** Thick pink borders for clarity

---

## 🌍 Browser Support

Works on all modern browsers:
- ✅ Chrome (Recommended)
- ✅ Firefox
- ✅ Edge
- ✅ Safari
- ✅ Brave
- ✅ Opera

---

## 🧪 Example Puzzle

The app includes a built-in example puzzle:

```
5 3 . . 7 . . . .
6 . . 1 9 5 . . .
. 9 8 . . . . 6 .
8 . . . 6 . . . 3
4 . . 8 . 3 . . 1
7 . . . 2 . . . 6
. 6 . . . . 2 8 .
. . . 4 1 9 . . 5
. . . . 8 . . 7 9
```

Click **"Load Example"** to try it!

---

## 🤝 Contributing

Contributions are welcome! Feel free to:
- 🐛 Report bugs
- 💡 Suggest new features
- 🔧 Submit pull requests
- ⭐ Star the repository

### Steps to Contribute:
1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is open source and available for everyone to use, modify, and distribute.

---

## 📊 Project Stats

- 📅 **Created:** 2025
- 🔢 **Lines of Code:** ~400+
- 📦 **File Size:** Lightweight (~20 KB)
- ⚡ **Performance:** Solves in < 100ms
- 🎯 **Algorithm:** Backtracking with optimization

---

## 🐛 Known Issues

None currently! If you find any bugs, please [open an issue](https://github.com/amaldev-ts/sudoku-solver/issues).

---

## 🚀 Future Enhancements

- [ ] Add difficulty levels (Easy, Medium, Hard, Expert)
- [ ] Random puzzle generator
- [ ] Step-by-step solving animation
- [ ] Hint system for users
- [ ] Save and load puzzles
- [ ] Multiplayer mode (race to solve)
- [ ] Sudoku variants (Killer, X-Sudoku, etc.)
- [ ] Print solved puzzle option
- [ ] Timer for solving manually
- [ ] Statistics tracker (solved puzzles count)

---

## ⭐ Show Your Support

If you like this project, please:
- ⭐ Star the repository on GitHub
- 🔄 Share it with friends
- 💬 Provide feedback

---

## 🙏 Acknowledgments

- 🧩 Inspired by classic Sudoku puzzle books
- 🎨 UI inspired by modern web design trends
- 🧠 Backtracking algorithm from computer science
- 💖 Built with passion and JavaScript

---

## 👨‍💻 Author & Contact

**Amal Dev TS**

Connect with me on:

- 🐙 **GitHub:** [@amaldev-ts](https://github.com/amaldev-ts)
- 📧 **Email:** [amalts5885@gmail.com](mailto:amalts5885@gmail.com)
---

## 📞 Get in Touch

Have questions, suggestions, or want to collaborate? Feel free to reach out!

- 📧 **For Email Inquiries:** amalts5885@gmail.com
- 🐙 **For Bug Reports:** [GitHub Issues](https://github.com/amaldev-ts/sudoku-solver/issues)

I'm always open to:
- 💼 Job opportunities
- 🤝 Collaboration projects
- 💬 Tech discussions
- 📚 Learning together

---

### 🎉 Made with ❤️ by Amal Dev TS

**Happy Sudoku Solving! 🧩✨**

---

⭐ **Don't forget to star this repository if you found it useful!** ⭐
