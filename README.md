# Sakura Bouquet 🌸

A procedural cherry-blossom bouquet made with Python, plus an interactive browser garden.

<p align="center">
  <a href="https://yashdev404.github.io/sakura-bouquet/">
    <img src="assets/sakura-preview.svg" alt="A moonlit pink sakura bouquet" width="360">
  </a>
</p>

<p align="center"><a href="https://yashdev404.github.io/sakura-bouquet/">✿ Open the interactive night garden ✿</a></p>

## Features

- Procedurally drawn sakura blossoms, drifting petals, stems, ribbon, moon and stars.
- Python renderer exports a looping animated GIF.
- Interactive HTML Canvas garden with pointer interaction and a petal-burst button.
- GitHub Actions workflow for GitHub Pages deployment.
- No JavaScript runtime dependencies.

## Run the Python renderer

Python 3.10+ is recommended.

```bash
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
python src/render_sakura.py
```

The GIF is written to `assets/sakura-bouquet.gif`.

## Run the website locally

```bash
python -m http.server 8000 --directory web
```

Open http://localhost:8000.

## GitHub Pages

The included workflow deploys the `web/` directory. In **Settings → Pages**, choose **GitHub Actions** as the source. The workflow will deploy after Pages is enabled.

Site URL: https://yashdev404.github.io/sakura-bouquet/

## Add it to your GitHub profile README

```md
[![Sakura Bouquet](https://raw.githubusercontent.com/yashdev404/sakura-bouquet/main/assets/sakura-preview.svg)](https://yashdev404.github.io/sakura-bouquet/)
```

## Stack

Python · Pillow · HTML · CSS · JavaScript Canvas · GitHub Actions

*An original procedural coding artwork. Made for a little pocket of spring.*
