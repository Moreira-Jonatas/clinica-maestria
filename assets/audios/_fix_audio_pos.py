# -*- coding: utf-8 -*-
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]

PLAYER_RE = re.compile(
    r"\s*<div class=\"audio-leitura\"[^>]*>.*?</div>\s*</div>\s*",
    re.DOTALL | re.IGNORECASE,
)
SRC_RE = re.compile(r'data-src=["\']([^"\']+\.mp3)["\']', re.I)


def player_html(src: str) -> str:
    return f"""
    <div class="audio-leitura" data-src="{src}" role="region" aria-label="Leitura em áudio desta página">
      <div class="audio-leitura-inner">
        <span class="audio-leitura-label">Ouça a leitura desta página</span>
        <button type="button" class="audio-leitura-shell" aria-label="Carregar e ouvir a leitura desta página">
          <span class="audio-leitura-play" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false"><path d="M8 5v14l11-7z"/></svg>
          </span>
          <span class="audio-leitura-track">
            <span class="audio-leitura-bar" aria-hidden="true"></span>
            <span class="audio-leitura-hint">Clique para ouvir — o áudio só carrega agora</span>
          </span>
        </button>
        <audio controls preload="none" controlslist="nodownload" hidden></audio>
      </div>
    </div>
"""


def fix_page(page: Path) -> str:
    html = page.read_text(encoding="utf-8")
    if 'lang="pt-BR"' not in html:
        return "bad-lang"

    m = PLAYER_RE.search(html)
    if not m:
        return "no-player"

    sm = SRC_RE.search(m.group(0))
    if not sm:
        return "no-src"
    src = sm.group(1)

    html2 = PLAYER_RE.sub("\n", html)

    mm = re.search(r"(<main\b[^>]*>)", html2, flags=re.I)
    if not mm:
        return "no-main"

    html3 = html2[: mm.end()] + "\n" + player_html(src) + html2[mm.end() :]

    if 'lang="pt-BR"' not in html3:
        return "lang-lost"
    if html3.count("a") < html.count("a") * 0.85:
        return f"a-drop {html.count('a')}->{html3.count('a')}"

    tmp = page.with_suffix(".html.tmpwrite")
    tmp.write_text(html3, encoding="utf-8")
    tmp.replace(page)
    return "ok"


def main() -> None:
    pages = sorted(p for p in ROOT.rglob("*.html") if "assets" not in p.parts)
    stats: dict[str, int] = {}
    for page in pages:
        r = fix_page(page)
        stats[r] = stats.get(r, 0) + 1
        if r != "ok":
            print(r, page.relative_to(ROOT))
    print("stats", stats)

    home = (ROOT / "index.html").read_text(encoding="utf-8")
    ai = home.find("audio-leitura")
    hi = home.find("hero-home")
    ci = home.find("hero-home-conteudo")
    print("audio idx", ai, "hero idx", hi, "conteudo idx", ci)
    print("snippet:")
    print(home[home.find("<main") : home.find("<main") + 700])


if __name__ == "__main__":
    main()
