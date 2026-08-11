# 🎲 Dice Roller Game

A modern, interactive dice roller web app built from scratch with **HTML, CSS, and Vanilla JavaScript**.

The project focuses on creating an engaging dice-rolling experience using custom **3D CSS animations, JavaScript logic, sound effects, roll history, and responsive UI interactions** — without relying on frameworks or external UI libraries.

## ✨ Features

* 🎬 Animated welcome screen
* 📖 Rules/instructions screen for new players
* 🎲 Single-die rolling mode
* 🎲🎲 Two-dice rolling mode
* 🔄 Toggle between single-die and two-dice modes
* 🧊 3D tumbling dice animation
* 💥 Drop-and-bounce animation effect
* 🔊 Rolling sound effects
* ⏱️ Controlled animation timing and result reveal
* 📜 Roll history
* 🎯 Highlighted latest result
* ↕️ Automatic history scrolling
* 🛡️ Rapid-click protection to prevent animation conflicts
* 🎭 Independent animations for two-dice mode
* 📱 Responsive interface

## 🛠️ Built With

* **HTML5** — structure and content
* **CSS3** — styling, 3D dice, animations, transitions, and responsive layouts
* **Vanilla JavaScript** — game logic, state management, user interactions, animation control, sound, and roll history

No frameworks were used.

## 🎮 How It Works

The experience begins with a welcome screen that introduces the player to the game.

### 1. Welcome Screen

When the application loads, the player is presented with an animated welcome screen and an invitation to enter the game.

### 2. Rules Screen

Before playing, users can view the rules/instructions so that someone unfamiliar with the game can understand how it works.

### 3. Choose Dice Mode

Players can switch between:

* **Single Dice Mode** — roll one die.
* **Two Dice Mode** — roll two dice simultaneously.

### 4. Roll the Dice

When the player clicks the **Roll** button, JavaScript generates the appropriate random result.

The application then controls the sequence of events:

1. The roll is triggered.
2. The rolling sound begins.
3. A short anticipation delay can occur before the visual roll begins.
4. The 3D dice animation starts.
5. The dice tumble and bounce.
6. The animation completes.
7. The result is revealed.
8. The result is added to the roll history.

This sequencing helps make the roll feel more deliberate instead of simply changing the dice immediately after a button click.

## 🎲 Single-Dice Mode

In single-dice mode, one 3D die is animated whenever the player rolls.

The application:

* Generates a random value from **1–6**
* Maps that value to the corresponding dice orientation
* Applies additional rotation to make each roll feel dynamic
* Runs the tumbling animation
* Reveals the final face
* Adds the result to the history
* Highlights the newest result
* Automatically scrolls the history to the latest roll

## 🎲🎲 Two-Dice Mode

Two-dice mode extends the same concept to two independent dice.

Each die receives its own randomly generated value and corresponding 3D orientation.

The dice can therefore land on different values while maintaining synchronized gameplay and animation timing.

## 🧊 3D Dice Animation

The dice are created using CSS 3D transforms rather than using a pre-built dice component.

The animation combines:

* `transform`
* `rotateX()`
* `rotateY()`
* 3D perspective
* Additional rotation/spinning
* Drop movement
* Bounce effects
* Animation timing

Extra rotations are added to the final orientation so that the dice don't simply snap from one face to another. Instead, they visually tumble before settling on the generated result.

## 🔊 Sound & Animation Sequencing

One of the project's key interactions is the relationship between the rolling sound and the dice animation.

Instead of having everything happen instantly, the roll can be sequenced so that the sound begins first, creating a short moment of anticipation before the dice actually start moving.

This is controlled with JavaScript timing mechanisms, allowing the application to coordinate:

**Button click → Sound → Delay → Dice animation → Result reveal**

This creates a more engaging rolling experience.

## 📜 Roll History

Every completed roll is recorded in the interface.

The history system allows players to see previous results instead of only seeing the latest roll.

The newest result is highlighted, and the history automatically scrolls so that the most recent roll remains visible.

## 🛡️ Rapid-Click Protection

The Roll button is protected against rapid repeated clicks.

Without this protection, users could trigger multiple animations before the previous roll had finished, potentially causing:

* overlapping animations
* incorrect results
* conflicting rotations
* duplicated history entries
* sound timing problems

The application therefore controls when another roll can be triggered.

## 🧠 JavaScript Concepts Used

This project provides practical experience with several important JavaScript concepts:

* DOM manipulation
* Event listeners
* Functions
* Conditional logic
* Arrays and objects
* Random number generation
* State management
* `setTimeout()`
* Animation timing
* CSS class manipulation
* Dynamic content generation
* Audio control
* Preventing repeated user interactions
* Synchronizing multiple UI events

## 📁 Project Structure

```text
dice-roller/
│
├── index.html
├── style.css
├── script.js
│
├── assets/
│   └── sounds/
│       └── dice-roll.mp3*
│       └── dice-bounce.mp3*
│   └── BackGroundImage.png 
│   └── Dice.png 
└── README.md
```

> Adjust the structure above to match the final project files.

## 🚀 Getting Started

### Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### Navigate into the project

```bash
cd dice-roller
```

### Run the project

Because this project uses plain HTML, CSS, and JavaScript, no package installation or build process is required.

Open `index.html` in your browser, or use the **Live Server** extension in VS Code for a smoother development experience.

## 🎯 Project Goals

The main goal of this project was not simply to create a button that generates a random number.

The project was designed to explore how **JavaScript logic can control a complete interactive UI experience**.

It combines:

> **Logic + Animation + Sound + Timing + User Interaction**

The result is a dice roller that feels like an actual game interface rather than a basic random-number generator.

## 🔮 Possible Future Improvements

Potential additions include:

* 🎮 Multiplayer mode
* 🏆 Score tracking
* 🥇 Win/loss system
* 🎯 Custom dice types
* 🎨 Additional dice themes
* 🔇 Sound toggle
* ⚙️ Settings panel
* 📊 Statistics for previous rolls
* 💾 Persistent roll history
* 🌐 Online multiplayer functionality

## 🌐 Live Demo

**Live Demo:** `YOUR_LIVE_DEMO_URL`

**Repository:** `https://github.com/BOYWIDASTEEZ/-dicerollergameapp.git`

## 👨‍💻 Author

**Martin Iwu**

Built with HTML, CSS, and Vanilla JavaScript.

---

### ⭐ If you found this project interesting

Feel free to explore the code, experiment with the animations, and build your own version of the game.

**Made with JavaScript, CSS, and a little bit of randomness. 🎲**
