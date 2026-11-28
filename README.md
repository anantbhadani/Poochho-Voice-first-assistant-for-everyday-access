# Poochho — Voice-first assistant for everyday access

**Live demo:** https://anantbhadani.github.io/Poochho-Voice-first-assistant-for-everyday-access/  
**GitHub repository:** https://github.com/anantbhadani/Poochho-Voice-first-assistant-for-everyday-access

Poochho is a friendly, voice-first prototype designed to make everyday product discovery easier for people who may find typing or navigating apps difficult. Speak a local product name—such as *bhindi* or *giloy*—and Poochho identifies it from a curated multilingual catalogue, explains what it is and how it is commonly used, shares regional names, and speaks a localized response. The goal is to make digital access feel as natural as asking someone nearby.

## Tech stack

- **HTML5** — app structure
- **CSS3** — responsive, accessible interface
- **Vanilla JavaScript** — local product matching, language handling and interaction
- **Web Speech API** — browser speech recognition and text-to-speech
- **GitHub Pages + GitHub Actions** — static site hosting and automated deployment
- **Docker Compose** — optional local preview

## Prototype flow
1. Speak or tap a one-word product query such as `bhindi`, `giloy`, `amla`, or `sarson` (Hindi-script aliases are supported too).
2. Poochho matches a curated multilingual alias list, including Hindi, English and selected regional names.
3. It explains the item and its common uses, shows a result card and speaks a localized reply.
4. Users can repeat or start over.

## Run locally
Open `index.html` in Chrome/Edge, or run a local static server:

```sh
python -m http.server 8080
```

Then visit http://localhost:8080.

## Docker
```sh
docker compose up --build
```
Open http://localhost:3000.

## GitHub Pages
The workflow in `.github/workflows/pages.yml` publishes the static site from the repository. In GitHub, open **Settings → Pages** and select **GitHub Actions** as the build/deployment source if prompted.

## Voice and browser support
Speech recognition uses the browser's Web Speech API, set to Hindi by default (Bhojpuri selection uses Hindi as best-effort input). It works best in current Chrome/Edge with microphone permission. Replies are localized based on selected language and recognized script/words; spoken output uses the matching browser voice when installed. Browser language coverage, accent recognition and voice quality vary by device. The sample query buttons always work, so the main demo does not depend on speech recognition or external AI APIs.

## Security
- No API keys, server secrets or user accounts are required.
- No backend is used; product matching runs locally in the browser.
- Conversation content is not sent to a Poochho server or persisted by this prototype.
- Do not speak or enter OTPs, UPI PINs, passwords or payment credentials.

## Scope
This is a hackathon prototype, not a production product. Local product matching is a curated alias dictionary, not a generative AI model or complete product catalogue. Hindi/Bhojpuri wording is prototype-level and should be validated with native speakers; some regional names vary by district. The app uses browser-native speech services, whose processing behavior depends on the browser/device.

## License
Prototype code for the Poochho hackathon submission.
