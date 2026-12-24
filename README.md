# vector-store

VECTOR MODS の店のページ（静的 HTML）。GitHub Pages で公開: https://tomnexttech.github.io/vector-store/

## 中身
- `index.html`・`ja/index.html` — 店の表。白い図面が一本の線でホログラムに変わる顔、回して選べる 12 体、道具の紹介、品の一覧。
- `works.html`・`ja/works.html` — 受注制作、Claude Code の設定と道具、使ってよい範囲と質問。
- `assets/v2/` — 両方の言語が読む CSS・JS・絵・動画。外部の書体・スクリプトは無し。
- `assets/` の直下 — 前の版の画像。受注制作の絵はここを読む。

## 意匠
- 白い紙は読む所、暗い所は見る所。その境が走査の線になる。
- 色は白・水色・赤だけで、赤は目を止める一点にだけ使う。
- 線は三段（手前 2px・中 1px 濃さ .6・奥 1px 濃さ .28）。目盛りと数は、描いた立体から数えた値だけを出す。

## 直すとき
- 値段と行き先は一か所の表から四つの HTML と JSON-LD を組み立てている。HTML を直に直さない。
- DL 数・星の数は載せない。
- Minecraft に触れる所には「Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.」を、Claude Code に触れる所には Anthropic と無関係である旨を添える。
- 公開物に作者の個人名を入れない。名義は VECTOR（VECTOR MODS）。
