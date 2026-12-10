# Customization Guide

Almost everything you'll want to change lives in **one file: [`js/config.js`](js/config.js)**.
Open it in VS Code, edit the text between the quotes `"…"`, save, and refresh the browser.

> **Placeholders**
> Any value that is empty (`""`) or starts with `[ADD` is a placeholder. Placeholders:
> - are highlighted with a **dashed amber outline**, so you can spot what's unfinished
> - are **never turned into links**: buttons show "Soon", and clicking them displays a friendly "coming soon" message
>
> When you've filled everything in, set `showPlaceholderHints: false` (at the top of `config.js`) if you'd like any leftover placeholders to appear as plain text.

**Editing tips**
- Keep the quotes and the comma at the end of each line: `name: "Your Name",`
- If you need an apostrophe inside text, that's fine, because the values use double quotes: `"I'm a student"`
- If the page suddenly goes blank after an edit, you probably removed a quote, comma or bracket. Press **F12 → Console** in the browser to see which line has the problem.

---

## 1. Change your name
In `js/config.js` → `personal`:
```js
name: "Muhammad Shakeel",
initials: "MS",          // shown in the logo badge
```
The name updates everywhere: navigation, hero, About text, footer and image alt text.
For search engines, also update `seo.title` in the same file, plus the `<title>` and `<meta name="author">` tags at the top of `index.html`.

## 2. Change your professional title / typing roles
```js
title: "Software Engineering Student | Aspiring Software Engineer",
heroHeading: "Building Digital Experiences Through Code.",
heroIntro: "A BS Software Engineering student from Pakistan who…",
roles: [
  "Software Engineering Student",
  "Frontend Developer",
  "Web Development Enthusiast",
  "Aspiring Software Engineer",
],
```
`roles` controls the typing animation. Add or remove lines freely.

## 3. Update About Me content
In `about`:
```js
paragraphs: [
  "First paragraph…",
  "Second paragraph…",
  "Third paragraph…",          // replace the [ADD …] placeholder sentence
],
interests: ["Frontend Development", "UI / UX Design", …],
goals: ["Grow into a professional software engineer", …],
```
Each string in `paragraphs` becomes its own paragraph. Add or delete entries as you like.

## 4. Add your university and education information
In `education` (your current degree):
```js
degree: "BS Software Engineering",
university: "University of Example",     // ← replace [ADD UNIVERSITY NAME]
degreeShort: "BS Software Engineering",  // shorter name used in the hero badge
semester: "",                             // OPTIONAL, e.g. "5th Semester" — "" hides it
currentSemester: null,                    // OPTIONAL number, e.g. 5 — null hides the progress bar
totalSemesters: null,                     // OPTIONAL, e.g. 8
duration: "2023 – 2027",                  // ← start year – expected graduation
location: "Lahore, Pakistan",
cgpa: "3.6 / 4.0",                        // or "" to hide the CGPA row
coursework: ["Data Structures & Algorithms", "Object-Oriented Programming", "Web Engineering"],
```
These values appear in About and the **Journey → Education** timeline. Semester details are hidden by default. Fill in `currentSemester` and `totalSemesters` only if you want a *Semester X of Y* progress bar. The "In progress" badge shows automatically until the final year in `duration`.

Earlier qualifications go in `previousEducation`:
```js
previousEducation: [
  { degree: "FSc Pre-Engineering", institution: "Example College", period: "2021 – 2023", score: "85%" },
  { degree: "Matriculation", institution: "Example School", period: "2019 – 2021", score: "" }, // "" hides the result
],
```

## 5. Update skills
In `skills`, each category looks like this:
```js
{
  category: "Frontend Development",
  icon: "cat-frontend",                 // file in assets/icons/ (without .svg)
  description: "Building responsive, accessible interfaces for the web.",
  items: [
    { name: "HTML5", icon: "html5", level: null },
    { name: "CSS3",  icon: "css3",  level: null },
  ],
},
```
- **Add a skill:** copy a `{ name: …, icon: …, level: null }` line into `items`.
- **Add a category:** copy a whole `{ category: … }` block.
- **Icons:** put an icon file in `assets/icons/` and write its name in `icon`. For SVG files you can leave out `.svg` (`icon: "react"`). For other formats, include the extension (`icon: "react.png"`). Built-in icons: `html5, css3, javascript, react, nextjs, typescript, flutter, responsive, cpp, python, git, github, vscode, figma, code` (generic). Category icons: `cat-frontend, cat-programming, cat-mobile, cat-tools`.
- **Glow colour:** `color: "#e34f26"` sets the tile's soft glow. Use the technology's brand colour or any CSS colour.
- **Skill levels (optional):** `level: null` hides the level ring. Set a number from 0 to 100 (e.g. `level: 70`) to show an animated ring on the tile. Only set levels you're comfortable claiming.
- The hero orbit, the scrolling ticker and the "technologies" count all update automatically from this list.
- The **"Also worked with"** card is generated automatically. It lists technologies from your projects' `tech` lists that aren't already skills.

## 6. Add new projects
In `projects`, copy a block and edit it:
```js
{
  title: "My New Project",
  category: "Web Application",
  type: "Web Development",  // filter group, e.g. "Web Development", "Mobile Apps", "Desktop Apps", "Tools"
  status: "In Development", // OPTIONAL badge: "Completed", "In Development", "Planning" — "" = no badge
  featured: false,          // true = large highlighted card at the top
  description: "What it does and what you learned.",
  image: "assets/images/projects/my-new-project.png",
  tech: ["HTML", "CSS", "JavaScript"],
  github: "https://github.com/username/my-new-project",
  demo: "https://my-new-project.netlify.app",
},
```
- **Remove a project:** delete its `{ … },` block.
- **Reorder projects:** move the blocks. Cards appear in the same order.
- **Filters:** a filter button is created for every distinct `type`, with a count. If all projects share one type, the filter bar hides itself.
- **Featured:** projects with `featured: true` get a wide two-column card. One featured project is recommended.
- **Status badge:** green for *Completed*, amber for *In Development*, violet for *Planning*. Only use "Completed" when the project really is finished. Projects whose status starts with "Planning" are not counted in the hero's *Projects* number.
- **No demo at all** (e.g. a desktop app): set `demo: null` and the Live Demo button disappears. `""` or `"[ADD …]"` shows a disabled *Soon* button instead.
- **Planned technology:** write it as `"Python (proposed)"`. It gets a dashed tag and is not listed in the ticker or *Also worked with*.
- If `github` or `demo` is still a placeholder, its button shows **"Soon"** instead of linking somewhere fake.
- If a project has no demo at all, keep the placeholder text or leave it as `""`. The button will show "Soon".

## 7. Replace project images
1. Save a screenshot of your project, ideally **1280 × 800 px** (16:10). PNG, JPG, WebP or SVG all work.
2. Put it in `assets/images/projects/`, e.g. `khareedo.png`.
3. Update the project's `image` path in `config.js`:
   ```js
   image: "assets/images/projects/khareedo.png",
   ```
Tip: compress images first (for example with squoosh.app) so the site stays fast. Aim for under 300 KB each.
If an image path is wrong, a placeholder image appears automatically instead of a broken image.

## 8. Add your profile photo
1. Use a square-ish photo (at least **800 × 800 px**), JPG or WebP.
2. Save it as `assets/images/profile.jpg`.
3. In `config.js`:
   ```js
   profileImage: "assets/images/profile.jpg",
   ```
The photo appears in the hero circle and the About section. The About photo uses a 4:5 crop centred on the image.

## 9. Update your email
```js
contact: {
  email: "yourname@example.com",
  …
}
```
This activates the email icon (opens the visitor's mail app), the Email contact card and the "send with your email app instead" option on the contact form.

## 10. Add GitHub and LinkedIn URLs
Use **full URLs**, including `https://`:
```js
contact: {
  email: "yourname@example.com",
  github: "https://github.com/your-username",
  linkedin: "https://www.linkedin.com/in/your-username",
},
```
The hero, contact and footer icons, and the contact cards, become real links that open in a new tab. For security, only `http://`, `https://` and `mailto:` links are accepted.

## 11. Connect the contact form
Out of the box the form **validates** messages but does **not send** them, because a static website has no server to send email. In that state it honestly tells visitors the form isn't connected yet, and offers to open their email app if your email address is set.

To actually receive messages, pick **one** free service and edit `contactForm` in `config.js`.

### Option A: Formspree (easiest)
1. Sign up at https://formspree.io and create a new form.
2. Copy your form endpoint, which looks like `https://formspree.io/f/abcdwxyz`.
3. Set:
   ```js
   contactForm: {
     provider: "formspree",
     endpoint: "https://formspree.io/f/abcdwxyz",
     accessKey: "",
   },
   ```

### Option B: Web3Forms
1. Get a free access key at https://web3forms.com. It is emailed to you.
2. Set:
   ```js
   contactForm: {
     provider: "web3forms",
     endpoint: "",
     accessKey: "YOUR-ACCESS-KEY",
   },
   ```

### Option C: Your own backend
Point `endpoint` at any URL that accepts a JSON `POST` with `{ name, email, subject, message }` and returns a 2xx status on success:
```js
contactForm: { provider: "custom", endpoint: "https://your-api.example.com/contact", accessKey: "" },
```

Once connected, a successful send shows a green **"Thank you!"** message and clears the form. A failure shows a friendly error and keeps what the visitor typed.
Test it once yourself after connecting. Some services ask you to confirm your email on first use.

## 12. Add experience
Only add real experience, such as internships, freelance work, volunteering or a teaching assistant role. In `experience`:
```js
experience: [
  {
    role: "Frontend Developer Intern",
    company: "Example Company",
    period: "Jun 2025 – Aug 2025",
    type: "Internship",
    description: "Built responsive UI components and fixed accessibility issues.",
    tags: ["HTML", "CSS", "JavaScript"],
  },
],
```
The first entry is highlighted as the most recent. If you have no experience yet, use `experience: [],`. The section then shows the friendly `experienceEmptyMessage` instead.

## 13. Add certificates
In `certificates`:
```js
certificates: [
  { title: "Responsive Web Design", issuer: "freeCodeCamp", date: "Mar 2025", url: "https://…" },
],
```
`url` turns the **View credential** button into a real link. Leave it as a placeholder or `""` and it shows "Soon".
Delete the placeholder blocks you don't need. An empty list shows "Certificates will be added soon."

## 14. Add achievements
In `achievements`:
```js
achievements: [
  { title: "1st place — University Coding Competition", description: "Solved 6/6 problems in the final round.", date: "2025" },
],
```
Only list achievements you have genuinely earned. An empty list shows a short "coming soon" note.

## 15. Add a CV / résumé download
1. Put your PDF in the `assets/` folder, e.g. `assets/Muhammad-Shakeel-CV.pdf`.
2. In `personal`:
   ```js
   resume: "assets/Muhammad-Shakeel-CV.pdf",
   ```
A **Download CV** button appears in the hero. While `resume` is empty, the button stays hidden.

---

## 16. Optional extras (WhatsApp, availability badge, GitHub section, theme, quick search)

All of these are in `js/config.js`. Anything left empty stays hidden.

| Setting | What it does |
|---------|--------------|
| `contact.WHATSAPP_NUMBER: "923001234567"` | International format: country code + number, no "+", spaces or dashes. Adds a WhatsApp contact card, a floating WhatsApp button, a social icon and a quick-search link. The chat opens with the message in `contact.whatsappMessage` |
| `personal.availability: "Available for internships & freelance"` | Shows a green status badge above your name in the hero. Only add it if it's true |
| `personal.badgeTitle` / `personal.badgeSubtitle` | Text of the small floating card under your photo |
| `githubActivity.username` | Your GitHub username. The **My code on GitHub** section and the hero *GitHub Repos* number load live from the GitHub API. Set it to `""` to hide the section |
| `githubActivity.repoCount` | How many recently updated repositories to show |

These two need no setup:
- **Light / dark theme:** the sun/moon button in the header. The visitor's choice is remembered.
- **Quick search:** press **Ctrl + K** (or **/**), or click the search button. It jumps to sections and projects, copies your email, and opens your links.

GitHub data is cached in the visitor's browser for one hour. GitHub allows 60 API requests per hour per visitor. If the data can't load, a friendly message with a link to your profile is shown instead.

---

## 17. Certificate images and the certificate viewer

Each certificate in `certificates` has:
- `url`: the original PDF (opened by the *Open PDF* button)
- `image` / `thumb`: the original certificate exported to an image, stored in `assets/images/Certificates/previews/`. Clicking a card opens the large image in a viewer. Arrow keys switch certificates and Esc closes the viewer.

To add a new certificate, put the PDF in `assets/images/Certificates/`. Then save a PNG/JPG/WebP image of it (for example a screenshot of the PDF) in `previews/` and add a block in `config.js`. Certificates are sorted by date automatically.

## 18. Project Experience

While `experience` is empty, the Journey section shows **Project Experience** instead, built automatically from your projects. The `personal.availability` text (e.g. "Open to Internship Opportunities") is shown there and in the hero. Add a real job or internship to `experience` and it replaces the project list.

---

## Other quick edits

| What | Where |
|------|-------|
| Contact heading / message | `contactSection` in `config.js` |
| Footer tagline | `footer.tagline` in `config.js` |
| Colours, fonts, spacing | The `:root` variables at the top of `css/style.css` (e.g. `--blue`, `--violet`, `--bg`) |
| Favicon | Replace `assets/icons/favicon.svg` |
| Navigation items | The `<ul class="nav-links">` list in `index.html` |
| Display font | `assets/fonts/` + the `@font-face` rule at the top of `css/style.css` (`--font-display`) |
| Section headings ("Get to know me", "Featured work", etc.) | Directly in `index.html` |
