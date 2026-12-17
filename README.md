<div align="center">

<h1>Jiddan's Journey</h1>

<p>
  Multi-page static website presenting personal biodata, an education timeline, and a local guide to Bekasi City by Jiddan Ibnu Ali.
</p>

<p>
  <a href="index.html"><img src="https://img.shields.io/badge/HTML5-4_Pages-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML5 4 Pages" /></a>
  <a href="https://getbootstrap.com/"><img src="https://img.shields.io/badge/Bootstrap-5.3.3-7952B3?style=flat-square&logo=bootstrap&logoColor=white" alt="Bootstrap 5.3.3" /></a>
  <a href="css/index.css"><img src="https://img.shields.io/badge/CSS3-Custom_Theme-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS3 Custom Theme" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-15803D?style=flat-square" alt="License MIT" /></a>
</p>

<p>
  <a href="#preview">Preview</a> &middot;
  <a href="#pages-overview">Pages</a> &middot;
  <a href="#highlights">Highlights</a> &middot;
  <a href="#tech-stack">Tech Stack</a> &middot;
  <a href="#quickstart">Quickstart</a> &middot;
  <a href="#project-structure">Project Structure</a> &middot;
  <a href="#license">License</a>
</p>

</div>

`jiddan-journey` is a static personal website built with HTML5, custom CSS, Bootstrap 5.3, and AOS scroll animations. It combines a personal profile and education timeline for Jiddan Ibnu Ali (Information Systems student at Surabaya State University) with three dedicated pages covering the history, traditional food, and landmarks of Bekasi City.

## Preview

### Home & Biodata (`index.html`)

![Home Page Preview](image/preview-home-journey.jpg)

### Bekasi Destinations (`destination.html`)

![Destination Page Preview](image/preview-destination-journey.jpg)

## Pages Overview

| Page | Title | Content |
| :--- | :--- | :--- |
| `index.html` | Journey & Story | Hero introduction with portrait, 3-column biodata (`About Me`, vertical `Education Journey` timeline, `Life Motto`), Bekasi quick-access cards, and social links |
| `profile.html` | Bekasi Patriot City | Collapsible accordion covering `History of Bekasi City`, the `Planet Bekasi` cultural reference, and `Where is Bekasi City Located` |
| `food.html` | Traditional Bekasi Food | Card showcase of four local dishes: *Sayur Gabus Pucung*, *Kue Dongkal*, *Kue Rangi*, and *Sop Janda* |
| `destination.html` | Bekasi Destinations | Card grid covering four Bekasi districts and hubs: *Summarecon Bekasi*, *Harapan Indah*, *Galaxy*, and *Kranji* |

## Highlights

- Unified dark palette across all four pages: Deep Slate (`#0F172A`), Dark Navy Surface (`#1E293B`), Patriot Cyan (`#06B6D4`), and Warm Amber (`#F59E0B`), paired with `Plus Jakarta Sans` and `Inter`.
- Shared fixed-top navigation bar using `backdrop-filter: blur(16px)`, active-route indicators, and a brand avatar.
- Vertical stepper timeline for educational milestones on the home page.
- Compressed image assets inside `image/` (under `300 KB` per file) for fast static page loads with zero build step.

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| Markup | HTML5 (4 standalone pages) |
| Styling & Layout | Bootstrap `5.3.3` (CDN) + per-page CSS (`css/index.css`, `profile.css`, `food.css`, `destination.css`) |
| Motion | AOS (`Animate On Scroll`) `2.3.1` |
| Typography | Google Fonts (`Plus Jakarta Sans`, `Inter`) |

## Quickstart

No build tools or package installation are needed. Clone the repository and serve the static directory with any local HTTP server:

```bash
git clone https://github.com/4jeeh/jiddan-journey.git
cd jiddan-journey
python -m http.server 8090
```

Open `http://localhost:8090` in your browser.

## Project Structure

```text
jiddan-journey/
├── css/
│   ├── index.css         # Home, biodata timeline, Bekasi cards, and footer styles
│   ├── profile.css       # Bekasi profile and accordion styles
│   ├── food.css          # Traditional food showcase styles
│   └── destination.css   # Bekasi destination grid styles
├── image/                # Optimized photography, portraits, and README previews
├── index.html            # Home and biodata page
├── profile.html          # Bekasi city profile page
├── food.html             # Bekasi culinary showcase page
├── destination.html      # Bekasi destinations page
├── LICENSE               # MIT License
└── README.md
```

## License

Released under the [MIT License](LICENSE).
