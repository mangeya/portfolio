# Personal Portfolio Website

A clean, dynamic, and responsive personal portfolio website with a dark theme and subtle color palette.

## Quick Start

Simply open `index.html` in your web browser to view the website.

## Structure

- `index.html` - Main HTML structure with all content
- `styles.css` - All styling and responsive design
- `script.js` - Dynamic interactions and animations
- `assets/` - Images and downloadable files
  - `profile.jpeg` - Your profile picture
  - `resume.pdf` - Your resume (add this file)

## How to Edit Content

All content is in `index.html` and is clearly commented. Here's where to find each section:

### Hero Section
- **Name & Title**: Lines 25-29
- **Tagline**: Line 30
- **Buttons**: Lines 31-34

### About Section
- **Intro paragraphs**: Lines 40-42
- **Technical skills**: Lines 48-59
- **Core strengths**: Lines 63-68
- **Languages**: Line 74

### Professional Experience
- **Each job**: Timeline items starting at line 83
- Format: Title → Company → Period → Bullet points

### Projects
- **Project cards**: Starting at line 148
- Each card has: Title → Tech stack → Description

### Education
- **University info**: Lines 170-193
- **Coursework tags**: Lines 181-191
- **Leadership roles**: Lines 197-217

### Contact
- **Email/Social links**: Lines 227-239
- **Work authorization**: Lines 241-244

## Adding Your Resume PDF

1. Save your resume as `resume.pdf`
2. Place it in the `assets/` folder
3. The download button is already configured

Note: The resume download link is included. If you prefer not to have your resume publicly available, remove lines 33-34 from `index.html`.

## Customizing Colors

Colors are defined at the top of `styles.css` (lines 8-19):

```css
--bg-primary: #0a0e27;        /* Main background */
--bg-secondary: #131829;      /* Alternate sections */
--bg-tertiary: #1a1f3a;       /* Cards/boxes */
--text-primary: #e4e6eb;      /* Main text */
--text-secondary: #b0b3b8;    /* Secondary text */
--accent-primary: #6b8cce;    /* Links/highlights */
--accent-secondary: #8fa3d1;  /* Gradients */
```

Adjust these values to change the entire color scheme.

## Features

- Smooth scrolling navigation
- Active section highlighting
- Fade-in animations on scroll
- Typing effect on hero tagline
- Parallax effect on hero section
- Fully responsive design
- Dark theme with subtle blue accents

## Browser Compatibility

Works on all modern browsers (Chrome, Firefox, Safari, Edge).

## Deployment

To deploy online:

1. **GitHub Pages**: Push to GitHub and enable Pages in settings
2. **Netlify**: Drag and drop the entire folder
3. **Vercel**: Connect your GitHub repository

No build process required - just static HTML, CSS, and JavaScript.
