# utattemita｜現行デザインと継承記録

[全社の管理索引](https://github.com/tetsufujiki/usi-creative-system/blob/74377188f6d6bce271458b90da80ade27cbcfae1/USDL_INDEX.md) ｜ 固有実装・Extensionは草案。固定版は参照用で、アプリから読み込まない。通信不可時は取得済みの usi-creative-system で git show 74377188f6d6bce271458b90da80ade27cbcfae1:USDL_INDEX.md を読む。未取得なら固有資料の確認まで。

## 採用基準
初めて録音する人の「歌ってみたい」を相談や予約に変える Playful Confidence。recの短縮版ではない。親しみやすい短文で不安を減らし、試聴と初回の流れを示す。初期READMEの未実装記述（7b711c0）は当時の段階。草案全体を採用扱いしない。

- --background #FFFFFF、--foreground #111118、--primary #FF3D8D、--accent #FF6B22。Geistの見出しとNoto Sans JP本文。components/sections/hero.tsx はmax-w-7xl、px-4→md:px-8、最初の行はclamp(2.75rem,13vw,10.5rem)、font-black、行高0.88。傾いた太枠ラベルと余白で軽さを出す。
- components/sections/ のsession-sample.tsx、first-session.tsx、final-cta.tsxを通して音源から行動へ。360以下の見出し切れ、折返しからlgの4列、動き低減時の試聴操作を確認。components/site-header.tsxのトップ復帰（3168e8c）とsite-footer.tsxの回遊を維持。

## 変更履歴
2026-12-18 JST｜[基準実装 45d5480](https://github.com/tetsufujiki/usi-utattemita/tree/45d548058e51158277645abeeb886db209074bbe)。GitHub Production 8655871038 success、[公開トップ](https://utattemita.united-studio.com/) HTTP 200。既存の正式採用表現を維持するため記録。全画面の視覚試験や全草案の採用を意味しない。共通原則の一括適用なし。

[CSS](app/globals.css)・[書体](app/layout.tsx)・[構成](app/page.tsx)が値の確認先。重要な改定は日付／対象・理由／値と例外／実装SHA／検証／公開確認日・未反映事項を追記。軽微な修正はコミット履歴で足りる。
