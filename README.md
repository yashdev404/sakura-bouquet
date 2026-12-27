# Sakura Bouquet 🌸

A procedural cherry-blossom bouquet made with Python, plus an interactive browser garden.

The Python renderer creates a looping GIF. The Canvas site lets visitors stir drifting petals with their pointer and release a petal burst with a click.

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

The included GitHub Actions workflow deploys the `web/` directory on pushes to `main`. In Settings → Pages, choose **GitHub Actions** as the source if needed.

After deployment: https://yashdev404.github.io/sakura-bouquet/

## Profile README embed

```md
[![Sakura Bouquet](https://raw.githubusercontent.com/yashdev404/sakura-bouquet/main/assets/sakura-bouquet.gif)](https://yashdev404.github.io/sakura-bouquet/)
```

## Stack

Python · Pillow · HTML · CSS · JavaScript Canvas · GitHub Actions
