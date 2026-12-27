# Sakura Dream 🌸🐈

A procedural moonlit sakura tree with drifting petals and a tiny sleeping cat, drawn in an interactive HTML Canvas scene. The repository also includes a Python renderer for the original procedural blossom artwork.

<p align="center">
  <a href="https://yashdev404.github.io/sakura-bouquet/">
    <img src="assets/sakura-preview.svg" alt="Moonlit sakura artwork" width="360">
  </a>
</p>

<p align="center"><a href="https://yashdev404.github.io/sakura-bouquet/">✿ Visit the night garden ✿</a></p>

## Features

- A branching sakura tree with glowing pink blossoms.
- Gentle falling petals, pointer interaction, and a petal-burst button.
- A curled-up sleeping cat beneath the tree.
- Moonlit night palette, softly twinkling stars, and subtle ground lighting.
- GitHub Actions workflow for GitHub Pages deployment.

## Run the website locally

\`\`\`bash
python -m http.server 8000 --directory web
\`\`\`

Open http://localhost:8000.

## Run the Python renderer

Python 3.10+ is recommended.

\`\`\`bash
python -m venv .venv
# Windows: .venv\\\\Scripts\\\\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
python src/render_sakura.py
\`\`\`

## GitHub Pages

Site: https://yashdev404.github.io/sakura-bouquet/

## Stack

Python · Pillow · HTML · CSS · JavaScript Canvas · GitHub Actions

*An original little night garden. Built for the quiet hours.*
