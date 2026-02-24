# Shiv Pratap Raj — Portfolio

Modern developer portfolio (Backend & AI Engineer). Pure HTML, CSS, and minimal JavaScript, optimized for **GitHub Pages**.

## Pages

| Page | Description |
|------|-------------|
| `index.html` | Hero, summary, featured projects, skills, CTA |
| `projects.html` | Detailed project case studies (problem → solution → tech → outcome) |
| `about.html` | Professional story and expertise |
| `services.html` | Freelance offerings with value-based descriptions |
| `contact.html` | Contact form + email |

## Local preview

Open `index.html` in a browser, or use a simple server:

```bash
# Python
python3 -m http.server 8000

# Node (npx)
npx serve .
```

Then visit `http://localhost:8000`.

## Deploy to GitHub Pages

1. Push this repo to GitHub.
2. **Settings → Pages** → Source: **Deploy from a branch**.
3. Branch: `main` (or your default), folder: **/ (root)**.
4. Save. The site will be at `https://<username>.github.io/<repo-name>/`.

If the repo is named `username.github.io`, the site will be at `https://username.github.io/`. Otherwise use `https://username.github.io/portfolio/` (or whatever the repo name is). All internal links use relative paths (`index.html`, `projects.html`, etc.), so they work in both cases.

## Contact form on GitHub Pages

The contact form works without a backend: on submit it shows a success message and an “Open in email client” link with the message pre-filled. To receive submissions automatically:

- Replace `shiv@example.com` in `contact.html` and `js/main.js` with your real email, or
- Use [Formspree](https://formspree.io): create a form, then set the form’s `action` in `contact.html` to your Formspree endpoint (e.g. `https://formspree.io/f/your-id`).

## Customization

- **CSS**: `css/styles.css` — theme colors use CSS variables (`--accent`, `--bg`, etc.). Dark/light is toggled via `data-theme` on `<html>`.
- **Copy**: Edit each HTML file for text and meta descriptions.
- **SEO**: Meta tags and headings are already set for “freelance backend developer” and “AI engineer”; adjust as needed.
