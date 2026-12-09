# Kartys Robotics Lab (Class 1 to 8)

A free, child-safe learning website by **Kartys Digital Academy** (CalistaKartys EdTech Private Limited, Nagaland, India) for children in Class 1 to Class 8 to learn **robots, drones, Arduino and Raspberry Pi**.

**Live site:** https://kartyscourses.github.io/kartys-robotics-ai-lab/

## What is inside

- **Class picker (Class 1 to 8)** with three pathways:
  - Class 1–2 *Little Explorers*: games, paper and screen labs only. No tools, wires or batteries.
  - Class 3–5 *Young Builders*: paper and cardboard builds (a grown-up cuts), plus screen labs.
  - Class 6–8 *Junior Engineers*: real code, and real Arduino / Pico / Raspberry Pi with a grown-up, USB power only, no soldering.
- **27 step-by-step lessons** across 4 topics. Every lesson has *You will need*, *What to do* and *You did it!*, plus safety notes where needed.
- **Maze Lab**: a Q-learning robot maze, with simple explanations of what it is for, how to train it and what "greedy" means.
- **Play Labs** (all on screen, nothing can break): Robot Path arrow coding, Drone Sky safe-flight planning, Light (button + LED), Traffic Light, Blink, Servo, Distance alarm and Pico Python blink.
- **Robo Dost** helper chat that runs fully in the browser and answers only from the site's own lessons.
- Word Book (glossary), Safety rules, a page for parents and teachers, a Wokwi page for age 13+, and Credits.

## Child safety and privacy

- No sign-up, no ads, no analytics, no cookies, no third-party scripts, fonts or frames. A Content-Security-Policy in `index.html` blocks outside scripts, frames and network connections.
- Robo Dost uses no AI service and no internet. It refuses unsafe and personal topics and saves nothing.
- Only the chosen class number and ticked lessons are kept in the browser's own `localStorage`. They never leave the device.
- Links to other websites show an "Ask a grown-up first" message.

## Wokwi

Wokwi's terms (https://wokwi.com/legal/terms) say users must be 13 or older and the free service is for personal, non-commercial use. Its embed example is described by Wokwi as an unsupported prototype. So this site does **not** embed the Wokwi simulator. It uses Wokwi's open-source, MIT-licensed **wokwi-elements** part pictures (served from `/vendor`), and links to Wokwi only for learners aged 13+.

## Run it locally

It is a plain static site with no build step:

```
python3 -m http.server 8000
# open http://localhost:8000/
```

## Files

- `index.html`: page shell
- `assets/css/site.css`: styles
- `assets/js/content.js`: all lesson, glossary, safety, helper and credits text
- `assets/js/maze.js`: the Q-learning Maze Lab
- `assets/js/labs.js`: Play Labs
- `assets/js/chatbot.js`: Robo Dost helper
- `assets/js/app.js`: page router and page layouts
- `vendor/wokwi-elements/`: wokwi-elements 1.9.2 (MIT) with its licence

See `THIRD_PARTY_NOTICES.md` for third-party licences. Kartys' own code is under the MIT licence (see `LICENSE`). Lesson text is free to reuse in classrooms with credit to Kartys Digital Academy. Third-party parts keep their own licences.
