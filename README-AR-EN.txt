# Nada Nabawy — Creative Portfolio

This is a responsive, custom-designed static portfolio website. It works on mobile and desktop and can be published free with GitHub Pages.

## What's included
- `index.html` — page structure and main text
- `styles.css` — design and responsive layout
- `projects.js` — portfolio sections and project details (the main file you edit to add work)
- `script.js` — interactions and project cards
- `assets/images/`, `assets/videos/`, `assets/audio/` — folders for your own files

## How to add a project (easiest method)
1. Put your media file in the matching `assets` folder:
   - video: `assets/videos/`
   - image: `assets/images/`
   - audio: `assets/audio/`
2. Open `projects.js` in a text editor (Notepad is fine).
3. Find the section you want, for example `id: "videography"`.
4. Replace `projects: []` with a project entry. Example:

```js
projects: [
  {
    title: "Event Highlight Reel",
    type: "video",
    media: "assets/videos/event-reel.mp4",
    role: "Filming",
    description: "A short event recap capturing key moments and atmosphere.",
    skills: "Videography, visual storytelling",
    url: ""
  }
]
```

For an online TikTok/Instagram/YouTube project, use the public link in `url` and you can leave `media` blank. Note: some platforms restrict embedding, so the link may open the original post instead of playing inside the site.

For a voice recording, use `type: "audio"` and a path such as `assets/audio/voice-sample.mp3`.
For a photo, use `type: "image"` and a path such as `assets/images/event-photo.jpg`.

You can add 4–5 projects inside each `projects: [ ... ]` array, separating project entries with commas. Keep project descriptions short and be accurate about your role. Do not publish confidential work or material you don't have permission to share.

## Preview locally
Double-click `index.html` to open it in your browser. Some browser features may behave differently when opened as a local file; publishing online is the best final check.

## Publish free with GitHub Pages
1. Create/sign in to a GitHub account at https://github.com/
2. Create a new **public** repository named `YOUR-USERNAME.github.io` (replace with your GitHub username).
3. Upload all the website files and folders from this package. Make sure `index.html`, `styles.css`, `script.js`, and `projects.js` are in the repository's top level.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**. Choose branch `main` and folder `/ (root)`, then save.
6. Wait a few minutes and open `https://YOUR-USERNAME.github.io/`.

Important: GitHub Pages sites are public. Do not upload private or sensitive files. Do not include large video files if possible; for large videos, use a public YouTube/Vimeo/TikTok link and add it as `url` in the project.

## Editing the site later
After you change `projects.js` or add media, upload the changed file(s) to the same repository and commit the changes. GitHub Pages will republish the site automatically.
