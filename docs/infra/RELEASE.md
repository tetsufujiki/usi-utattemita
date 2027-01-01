# 歌ってみた｜Cloudflare 配信と検証

正式配信は Cloudflare Workers の `usi-utattemita-static`。[通常運用基準](https://github.com/tetsufujiki/usi-infrastructure/blob/main/maintenance.md)・[配信台帳](https://github.com/tetsufujiki/usi-infrastructure/blob/main/README.md) と照合する。Actions は検査用。承認された main の本番成果物と設定を確認し、対象 Worker のみ切り替える。公開応答と配信版を照合して台帳に記録する。通常の復旧先は直前の正常な Cloudflare 版。旧 Vercel は保全し、[例外復旧](https://github.com/tetsufujiki/usi-infrastructure/blob/main/handoff09.md) は別承認。通常の公開・復旧で DNS・メール・他ホストの設定を変更しない。

正規URL https://utattemita.united-studio.com/ ｜ USDL.mdが基準。Reserveの操作やDNS変更は含めない。

## 同一SHAから作る
1. 他案件の作業場所と分離。Node 24.16.0、pnpm 11.20.0、固定lock、外部フォント取得可、DB・配送鍵なし。pnpm install --frozen-lockfile --ignore-scripts。通常Nextは pnpm build。静的出力とは別作業場で実施。
2. USI_STAGE を local / preview / validation / production のいずれかに明示。未設定は計測しない。NEXT_PUBLICに鍵を載せない。USI_STATICはbuild:static内部だけで1。
3. 例：export USI_STAGE=validation → pnpm build:static → node tests/export.mjs。outだけが配信物。release-manifest.jsonは非公開でSHAと保管。ビルドは新しい場所で毎回行い、本番と検証を混ぜない。pnpm typecheck、pnpm lint、pnpm test:tracking。PRと手動の static-check は検査のみ。CIの実行時間・無料枠確認後に導入。資料だけなら公開しない。
4. 画像はpublic/imagesの既知ローカル写真に限定。384/640/828/1280/1920px、WebP品質75。原寸不足・未知のパス・過大ファイルで止める。新規媒体は権利、EXIF、ICC、srcset、OGPを確認。動画はRange 206を検証。公開対象外ファイルをpublicに置かない。
5. production と validation を同じSHAから独立生成。前者だけに既存GAタグを含む。後者の配信物をそのまま昇格しない。正式ホスト＋HTTPS＋既存機密URL・テストCookie除外を維持。GTM/Adsを新設しない。予約リンクのbooking_link_click、位置、計測先、1秒内抑制を守る。疑似テストのみ。

## 検証と公開を混同しない

料金切替：2027-02-01 00:00 JST。1月の予告なし。production の build:static は2月版を先に作り、切替前だけ同じビルドIDで現行版も作る。out/__uta-feb/ は内部専用で、直接アクセスは404。WorkerがトップとNextの遷移データをリクエスト時刻で選ぶため、事前に両版を含むWorkerを公開すれば当日の作業は不要。公開後は / と /index.txt の料金、内部パスの404を確認する。切替後は旧料金だけの版に戻さない。比較は USI_STAGE=preview USI_PRICE_PREVIEW=current または new でそれぞれ静的ビルド。本番ではプレビュー指定不可。
- wrangler.validation.jsonc は検証専用。全経路Worker先行、認証は毎回暗号乱数32バイトの小文字hexをBearerにし、WorkerにSHA256 hexのDIGESTと30分以内のEXPIRES（Unix ms）、REVISIONだけ渡す。生値をコマンド・URL・ログ・Gitに置かない。設定なし・失効時は拒否。専用ホスト以外へヘッダー転送禁止。preview_urls無効、noindex、private no-store、外部計測遮断。未認証のHTML/JS/画像/sitemapをGET/HEADで試験。robotsは事業者の自動応答に注意。
- 本番は別プロジェクト・別権限、通常は静的優先。検証用gateやnoindex、検証CSPを流用しない。/index.htmlは現在404のため専用の例外規則で保つ。404ページ・日本語・末尾スラッシュ・クエリ・旧リンクを実機比較。HTMLは再検証、ハッシュ付き資産だけ長期キャッシュ。HSTSとHTTPS、既存の正規URL、robots、サイトマップ、OG、構造化データ、予約誘導を維持。正式設定の作成・経路変更は別承認。
- 承認したSHA・配信物ハッシュ・変更対象ホスト・直前版・旧DNS値・TTL・証明書・観測担当を記録。公開はサイト単位で直列、同一対象に二重発行しない。検証後に公開承認を得て対象 Worker の指定版だけを配信。公開直後と15分・24時間後にHTTPS、画像、リンク、SEO、5xx、計測設定を確認。広告イベントや予約は作らない。

## 復旧
誤配信、継続5xx、計測漏れ、予約導線不良、noindex残留なら以降の公開を止める。対象Workerの100%配信先を記録済みの直前版へ戻す。管理画面の成功だけで判断せず複数地点で版・ハッシュ・キャッシュを再検査。古いHTMLが参照するJS/画像を維持。DBや外部設定はWorker復旧対象外。経路障害で旧環境が必要な場合のみ、稼働・契約・TLS・互換性を再確認し、例外復旧の個別承認を得る。メール・他サブドメインを触らない。復旧時間を実測する。
他社へはout＋ハッシュ一覧＋URL例外表＋ヘッダー要件を移送。Xserver等の別ディレクトリでindex、MIME、未知404、_next、圧縮、TLSと独自エラー文書を確認し、旧版を残して切替。認証は別途必須。配信先固有の機能に本文を依存させない。
