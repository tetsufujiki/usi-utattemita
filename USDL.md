# utattemita｜現行デザインと継承記録

[全社の管理索引](https://github.com/tetsufujiki/usi-creative-system/blob/74377188f6d6bce271458b90da80ade27cbcfae1/USDL_INDEX.md) ｜ 固有実装・Extensionは草案。固定版は参照用で、アプリから読み込まない。通信不可時は取得済みの usi-creative-system で git show 74377188f6d6bce271458b90da80ade27cbcfae1:USDL_INDEX.md を読む。未取得なら固有資料の確認まで。

## 採用基準
初めて録音する人の「歌ってみたい」を相談や予約に変える Playful Confidence。recの短縮版ではない。親しみやすい短文で不安を減らし、試聴と初回の流れを示す。初期READMEの未実装記述（7b711c0）は当時の段階。草案全体を採用扱いしない。

- --background #FFFFFF、--foreground #111118、--primary #FF3D8D、--accent #FF6B22。Geistの見出しとNoto Sans JP本文。components/sections/hero.tsx はmax-w-7xl、px-4→md:px-8、最初の行はclamp(2.75rem,13vw,10.5rem)、font-black、行高0.88。傾いた太枠ラベルと余白で軽さを出す。
- components/sections/ のsession-sample.tsx、first-session.tsx、final-cta.tsxを通して音源から行動へ。360以下の見出し切れ、折返しからlgの4列、動き低減時の試聴操作を確認。components/site-header.tsxのトップ復帰（3168e8c）とsite-footer.tsxの回遊を維持。

## 公開確認済み｜2026-12-20 JST

以下の3件を現行基準に採用。実装 a70a665dc65ae1cf71585d54f2436ce1b7cad989、main 360768f、Cloudflare 38f847aa-3d16-4c71-98e2-568701f29294。公開後HTML・CSS・OGP・サイトマップのハッシュ一致。1440/390/320でメニュー・先頭復帰・予約先を確認。配信後のゾーン検索エラーは既存経路で新版100%を確認、再配信なし。旧基準の見出し寸法・レイアウトより本実装を優先。

2026-12-20 JST｜レコードのUSIロゴ。マイクの絵が隠れて判別しにくいため、本体サイトと同じ `app/icon.png` を上下の盤面に使用。HEROはピンク地の中央に白いロゴを置き、盤と一緒に10秒で1回転。波形カードでロゴの一部が隠れる構図を保つ。最後は小さくても読めるようライム地に黒、盤と一緒に回転し句点で正立。動き低減時は静止。実装は `components/sections/vinyl-record.tsx` と同名のCSS、`hero.module.css`、`final-cta.module.css`。ローカルでPC・スマホの表示、停止・再生、着地を確認。

2026-12-20 JST｜HEROのレーベル印刷を採用。回転中もレコードらしさが伝わるよう、ピンク地に同心円と「SIDE A」「45 RPM」を入れ、外周に「UNITED STUDIO INC」「UTATTEMITA」を向かい合わせに配置。印刷は `components/sections/hero-label.svg` をHEROにのみ適用し、句点の小さな盤はライム地に黒のUSIのみ。PC・スマホで回転、停止、再生を確認。

2026-12-20 JST｜初めての録音を身近にするポスター構成を採用。HEROの一曲、波形とUSI盤、再演と停止、番号と英字主体の見出し、03の不要品と持ち物、04の2料金と初回割引、写真、FAQ、白波形と句点の着地を一連に。操作は丸いボタン、ラベルは角形。白帯と黒いクレジット、OGPにも同じブランドを展開。動き低減・320〜2560px確認。

2026-12-20 JST｜上記のうち下の句点の黒ロゴのみ更新。小さな曲線の段差を抑えるため支給AIの輪郭を components/sections/usi-mark.svg に抽出、4倍描画して縮小。上の白いロゴは従来通り。実装 cfdc8ed2dde8e91b07322a5a157b31d15b4044e9、Cloudflare 75ab06f3-34f8-430c-8103-e80de438987b。本番HTML・CSS・SVG一致、1440/390/320pxの着地・再演と動き低減を確認。

## 変更履歴
2026-12-18 JST｜[基準実装 45d5480](https://github.com/tetsufujiki/usi-utattemita/tree/45d548058e51158277645abeeb886db209074bbe)。GitHub Production 8655871038 success、[公開トップ](https://utattemita.united-studio.com/) HTTP 200。既存の正式採用表現を維持するため記録。全画面の視覚試験や全草案の採用を意味しない。共通原則の一括適用なし。

[CSS](app/globals.css)・[書体](app/layout.tsx)・[構成](app/page.tsx)が値の確認先。重要な改定は日付／対象・理由／値と例外／実装SHA／検証／公開確認日・未反映事項を追記。軽微な修正はコミット履歴で足りる。
