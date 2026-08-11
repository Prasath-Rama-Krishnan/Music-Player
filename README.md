# 🎵 Music Player Web Application

A responsive and interactive **Music Player Web Application** built using **HTML, CSS, and JavaScript**.

The application provides a modern music-listening experience with **play/pause controls, next/previous navigation, shuffle, loop, volume control, progress tracking, album artwork, and an animated background video**.

The project also demonstrates the practical use of a **Linked List data structure** for managing the music playlist, while audio files are hosted on **Cloudinary** and streamed through the browser using the **HTML5 Audio API**.

---

## 🚀 Live Demo

🎧 **Live Application:**
https://my-music-track.netlify.app/

💻 **GitHub Repository:**
https://github.com/Prasath-Rama-Krishnan/Music-Player

---

## 🧠 Project Overview

This project is a browser-based music player designed to provide a simple and interactive music-listening experience.

Users can:

* ▶️ Play and pause songs
* ⏮️ Play the previous song
* ⏭️ Play the next song
* 🔀 Shuffle the playlist
* 🔁 Enable or disable loop mode
* 🔊 Control audio volume
* ⏱️ Seek through the current song
* 🎵 View the current song title and artist
* 🖼️ View album artwork
* 🎬 Experience an animated background video
* ☁️ Stream audio files hosted on Cloudinary

The application is built without a frontend framework, making it a practical project for understanding **JavaScript DOM manipulation, event handling, audio APIs, and data structures**.

---

## ✨ Features

### ▶️ Music Playback

The player provides standard music playback functionality:

* Play
* Pause
* Next
* Previous
* Automatic song progression
* Current song display
* Artist information
* Album artwork

The application uses the browser's **HTML5 Audio API** to control audio playback.

---

### 🔀 Shuffle Mode

Shuffle mode randomly selects songs from the playlist.

```text
Shuffle ON
    ↓
Generate Random Song
    ↓
Select Song
    ↓
Update Player
    ↓
Play Audio
```

This functionality allows users to listen to songs in a random order.

---

### 🔁 Loop Mode

The player supports loop functionality.

When loop mode is enabled, the current song can continue playing instead of moving through the playlist normally.

The playlist maintains the loop state through JavaScript.

---

### ⏮️ Previous & ⏭️ Next

Users can navigate through the playlist using:

* Previous button
* Next button

The playlist maintains the current song and moves between songs using the custom playlist implementation.

---

### ⏱️ Progress Bar

The player contains a progress slider that allows users to:

* View current playback progress
* Seek to a specific position
* Track elapsed time
* View total duration

The progress bar is synchronized with the HTML5 Audio element.

---

### 🔊 Volume Control

A volume slider allows users to control the audio volume directly from the music player.

```text
Volume
0% ─────────────── 100%
```

---

## ☁️ Cloudinary Audio Storage

The music files are hosted on **Cloudinary** instead of being stored directly inside the GitHub repository.

The JavaScript playlist contains the corresponding Cloudinary audio URLs.

When a user selects a song, the application loads the Cloudinary URL into the HTML5 Audio element.

### Audio Flow

```text
User selects song
       ↓
Playlist provides Cloudinary URL
       ↓
HTML5 Audio API
       ↓
Cloudinary
       ↓
Audio streamed to browser
       ↓
User listens to song
```

### Benefits

Using Cloudinary for audio storage helps to:

* Keep large audio files outside the Git repository
* Reduce repository size
* Store media on cloud infrastructure
* Access audio through URLs
* Separate application code from media files

---

## 🎬 Animated Background

The application uses a background video to create an immersive visual experience.

```text
Background Video
       ↓
Autoplay
       ↓
Muted
       ↓
Loop
       ↓
Music Player Interface
```

The background video provides a dynamic visual layer while the music is playing.

---

## 🧠 Data Structure Implementation

One of the main technical aspects of this project is the implementation of a **Linked List** for playlist management.

Instead of managing the playlist only with a normal array, each song is represented as a node.

### Song Node

```text
SongNode
 ├── song
 └── next
```

Each node contains:

* Song information
* Reference to the next song

### Playlist

The playlist maintains information such as:

```text
head
current
songsArray
loopMode
shuffleMode
```

### Linked List Structure

```text
Head
 │
 ▼
Song 1 → Song 2 → Song 3 → Song 4 → Song 5
                                      │
                                      ▼
                                    null
```

This provides practical experience in applying a **Linked List data structure to a real-world application**.

---

## 🔄 Playlist Workflow

```text
                Playlist
                   │
                   ▼
              Current Song
                   │
        ┌──────────┴──────────┐
        ▼                     ▼
   Previous Song           Next Song
        │                     │
        └──────────┬──────────┘
                   ▼
              Update Player
                   │
                   ▼
             Play Cloudinary
                  Audio
```

---

## 🎵 Music Playlist

The project includes multiple songs from different artists and genres.

Example tracks include:

* **Chellamma** — Anirudh Ravichander, Jonita Gandhi
* **Samajavaragamana** — S. Thaman, Sid Sriram
* **Dopamine Addict** — Alec Benjamin
* **Unakkul Naanae** — Pritt
* **Tum Hi Ho** — Arijit Singh
* **Believer** — Imagine Dragons
* **Paadatha Pattellam**
* **Kaattumalli** — Ilaiyaraaja, Ananya Bhat
* **Ennodu Nee Irundhal** — A.R. Rahman, Sid Sriram, Sunitha Sarathy
* **Nira** — Nivas K. Prasanna, Sid Sriram, Gautham Vasudev Menon, Malvi Sundaresan

The playlist information and Cloudinary audio URLs are managed through JavaScript.

---

## 🛠️ Technologies Used

| Category       | Technology      |
| -------------- | --------------- |
| Structure      | HTML5           |
| Styling        | CSS3            |
| Programming    | JavaScript      |
| Audio Playback | HTML5 Audio API |
| Audio Storage  | Cloudinary      |
| Icons          | Font Awesome    |
| Data Structure | Linked List     |
| Deployment     | Netlify         |

---

## 🏗️ Application Architecture

```text
┌───────────────────────────────────┐
│          Music Player UI          │
│                                   │
│  Album Artwork                    │
│  Song Title                       │
│  Artist Name                      │
│  Play / Pause                     │
│  Previous / Next                  │
│  Shuffle / Loop                   │
│  Progress Bar                     │
│  Volume Control                   │
└────────────────┬──────────────────┘
                 │
                 ▼
        ┌─────────────────┐
        │    JavaScript   │
        │                 │
        │ Playlist Logic  │
        │ Event Handling  │
        │ Audio Control   │
        └────────┬────────┘
                 │
          ┌──────┴──────┐
          ▼             ▼
   Linked List      Cloudinary
   Playlist         Audio Files
          │             │
          └──────┬──────┘
                 ▼
          HTML5 Audio API
```

---

## 📁 Project Structure

```text
Music-Player/
│
├── videos/
│   └── background.mp4
│
├── index1.html
├── sample.js
├── styles.css
├── README.md
└── .gitignore
```

### File Description

| File / Folder | Description                                                    |
| ------------- | -------------------------------------------------------------- |
| `index1.html` | Main music player interface                                    |
| `sample.js`   | Playlist logic, linked list, audio controls and event handling |
| `styles.css`  | Music player styling and layout                                |
| `videos/`     | Background video used by the player                            |
| `README.md`   | Project documentation                                          |

The actual audio files are hosted on **Cloudinary** and accessed through their URLs from JavaScript.

---

## 🎨 User Interface

The music player contains the following major UI components:

```text
┌────────────────────────────────────┐
│                                    │
│          Background Video          │
│                                    │
│        ┌──────────────────┐        │
│        │  Album Artwork   │        │
│        └──────────────────┘        │
│                                    │
│           Song Name                │
│           Artist Name              │
│                                    │
│       🔀  ⏮  ▶  ⏭  🔁           │
│                                    │
│       ───── Progress ─────         │
│                                    │
│       ────── Volume ──────         │
│                                    │
└────────────────────────────────────┘
```

---

## 🔄 Application Workflow

```text
User Opens Application
          ↓
Music Player Loads
          ↓
Playlist Initialized
          ↓
Linked List Created
          ↓
Current Song Selected
          ↓
Cloudinary Audio URL Loaded
          ↓
HTML5 Audio API
          ↓
Song Played
          ↓
User Controls Playback
     ┌────┼────┬────┬────┐
     ↓    ↓    ↓    ↓    ↓
   Play Next Prev Shuffle Loop
     │
     ↓
Player State Updated
```

---

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Prasath-Rama-Krishnan/Music-Player.git

cd Music-Player
```

### 2. Run the Project

This is a **static HTML, CSS and JavaScript project**, so Node.js or npm is not required.

Simply open:

```text
index1.html
```

in a modern web browser.

### Recommended

For development, use **VS Code Live Server**:

1. Open the project in VS Code.
2. Install the Live Server extension.
3. Right-click `index1.html`.
4. Select **Open with Live Server**.

---

## 🌐 Deployment

The application is deployed using **Netlify**.

🌐 **Live Application:**

https://my-music-track.netlify.app/

The application can be accessed directly through the browser without installing any additional software.

---

## 📚 Key Learning Outcomes

Through this project, I gained practical experience in:

* HTML5 development
* CSS styling
* JavaScript programming
* DOM manipulation
* JavaScript event handling
* HTML5 Audio API
* Audio playback management
* Cloudinary media storage
* Working with external media URLs
* Playlist management
* Linked List implementation
* Array-based shuffle logic
* Managing application state
* Building interactive UI controls
* Working with background video
* Deploying a static web application using Netlify

---

## 🧩 Data Structures & Algorithms

### Linked List

The playlist uses a custom **Linked List** implementation.

The main operations include:

* Adding songs
* Getting the current song
* Moving to the next song
* Moving to the previous song
* Looping through songs
* Managing playlist state

### Array

An array is also maintained to support operations such as:

* Random song selection
* Shuffle functionality
* Playlist access

This project demonstrates how different data structures can be combined to solve practical application requirements.

---

## 💡 Project Highlights

The key technical highlights of this project are:

### 1. Custom Playlist Data Structure

Instead of relying entirely on a simple array, the project implements a Linked List to represent the playlist.

### 2. Cloud-Based Audio Storage

Audio files are hosted on Cloudinary, keeping large media files separate from the source-code repository.

### 3. HTML5 Audio API

The browser's native Audio API is used for:

* Playing audio
* Pausing audio
* Changing volume
* Seeking
* Tracking playback time

### 4. Interactive Controls

The player provides multiple controls that dynamically update the interface and audio state.

---

## 🔮 Future Improvements

The project can be further enhanced with:

* 🔍 Song search functionality
* ❤️ Favorite songs
* 📂 Multiple playlist creation
* 💾 LocalStorage-based playlist persistence
* 🕘 Listening history
* 🎵 Recently played songs
* 🎚️ Equalizer controls
* ⌨️ Keyboard shortcuts
* 📱 Improved mobile UI
* 🎨 Multiple themes
* 🔐 User accounts
* ☁️ Cloud-based user playlists
* 🎼 Dynamic song metadata
* 📊 Listening statistics
* 📲 Progressive Web App (PWA) support

---

## 👨‍💻 Author

### Prasath R

**Computer Science & Engineering**

🌐 **Portfolio:**
https://portfolio-005.vercel.app/

💼 **LinkedIn:**
https://www.linkedin.com/in/prasath-ramakrishnan-567a71295

💻 **GitHub:**
https://github.com/Prasath-Rama-Krishnan

---

## ⭐ Support

If you like this project, consider giving the repository a ⭐ on GitHub.

**Thanks for checking out the project!**
