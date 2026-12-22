# Social-Media-Post-Planner
# Planner – Social Media Content Planner

A simple and modern social media content planning application built using HTML, CSS and JavaScript. Planner helps users organize their social media posts, schedule content, upload media and manage their content calendar in one place.

---

## ✨ Features

### 1. Dashboard
- Clean and modern dashboard interface.
- Black and yellow colour theme.
- Easy navigation between sections.
- Responsive layout for different screen sizes.

### 2. Create and Manage Posts
- Create social media posts.
- Select a social media platform.
- Choose a scheduled date.
- Write and save post captions.
- Set post status:
  - Draft
  - Scheduled
  - Published

### 3. Media Upload
- Upload images and videos.
- Preview uploaded media before saving.
- Supports JPG, PNG, WEBP, MP4 and WEBM formats.
- Remove selected media before saving.

### 4. Interactive Content Calendar
- Weekly sliding calendar.
- Navigate between previous and next weeks.
- Select individual dates to view scheduled posts.
- Visual indicators for dates containing posts.
- View posts according to their scheduled dates.

### 5. Delete Posts
- Delete planned posts.
- Confirmation before deleting.
- Automatically update the calendar after deletion.
- Remove associated uploaded media.

### 6. Local Data Storage
- Post information is stored using Browser Local Storage.
- Images and videos are stored using IndexedDB.
- Saved posts remain available after refreshing the page in the same browser, provided browser data is not cleared.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application functionality |
| Local Storage | Saving post information |
| IndexedDB | Storing uploaded media |

---

## 📂 Project Structure

```text
Planner/
│
├── index.html       # Main dashboard
├── style.css        # Application styling
├── script.js        # Application functionality
└── README.md        # Project documentation
```

---

## 🚀 Getting Started

Follow these steps to run Planner on your computer.

### Prerequisites

- A modern web browser (Chrome, Firefox, Edge).
- Visual Studio Code (recommended).
- Live Server extension (recommended).

### Installation

**1. Clone the repository**

```bash
git clone YOUR_REPOSITORY_URL
```

**2. Open the project folder**

```bash
cd Planner
```

**3. Open the project in VS Code**

```bash
code .
```

**4. Run the application**

Open `index.html` using the Live Server extension in VS Code.

Alternatively, open `index.html` directly in your browser.

---

## 💡 How to Use

1. Open the Planner dashboard.
2. Select the social media platform.
3. Choose your scheduled date.
4. Write your post caption.
5. Upload an image or video if required.
6. Select the post status.
7. Click **Save Your Post**.
8. View your post in the content calendar.
9. Select a date to see the posts scheduled for that day.
10. Use the Delete Post button to remove a planned post.

---

## 🔮 Future Improvements

The project can be extended with the following features:

- [ ] User registration and login system.
- [ ] Cloud database integration.
- [ ] Cloud storage for uploaded media.
- [ ] Edit existing posts.
- [ ] Drag-and-drop post scheduling.
- [ ] Monthly calendar view.
- [ ] Search and advanced post filtering.
- [ ] Social media API integration.
- [ ] Automatic post publishing.
- [ ] Dashboard analytics and statistics.

---

## ⚠️ Current Limitations

- Data is currently stored locally in the browser.
- Posts are not synchronized between different devices.
- Clearing browser data may remove saved posts and media.
- User authentication and cloud storage have not yet been implemented.
- Creating a scheduled post does not automatically publish it to a social media platform.

---

## 👨‍💻 Author

**Suman Singha**

GitHub: [@sallahsarkar6](https://github.com/sallahsarkar6)


---

## 📄 License

This project is open for learning and educational purposes. Add a formal license if you want others to reuse, modify or distribute the code under specific terms.
