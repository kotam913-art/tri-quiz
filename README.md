# 高校数学クイズ 開発者向けソース

商用版のフロントエンド一式です。三角関数4課題と指数・対数18課題を収録しています。元の版は main の 14aca14 にある commercial ディレクトリです。

## 手元で起動する

ZIPを展開して README.md のあるフォルダで次のコマンドを実行し、[トップページ](http://127.0.0.1:8000/)を開きます。ビルドは不要です。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Git で取得する場合は次のコマンドを使います。

```sh
git clone --single-branch --branch quiz-developer https://github.com/kotam913-art/tri-quiz.git
cd tri-quiz
```

## HTML 一覧

| ファイル | 役割 |
| --- | --- |
| [index.html](index.html) | 単元選択 |
| [quizzes.html](quizzes.html) | 三角関数の一覧 |
| [trig-basic-2026.html](trig-basic-2026.html) | 三角比の基礎 |
| [angle-circle-practice-2026.html](angle-circle-practice-2026.html) | 角度・弧度法・単位円 |
| [trig-function-values-2026.html](trig-function-values-2026.html) | 三角関数の値と思考ステップ |
| [radian-angle-pairs-2026.html](radian-angle-pairs-2026.html) | 弧度法と2つの角 |
| [exponent-log/index.html](exponent-log/index.html) | 指数・対数の一覧 |
| [exponent-log/quiz.html](exponent-log/quiz.html) | 18課題共通の解答画面 |

指数・対数の問題は [data.js](exponent-log/data.js) にあります。URL の id で課題を選びます。[底の変換公式を開く](http://127.0.0.1:8000/exponent-log/quiz.html?id=explog-11)と、開始・解答・採点・再挑戦を確認できます。表示や操作は app.js、計算や判定は engine.js、数式の整形は format.js を参照してください。

## 提出機能

開発用に submission/config.js の endpoint を空にしています。ブラウザ内の採点は利用できます。提出を試すには、別途テスト用の Google Apps Script 受付を用意し、開発元のオリジンを許可してから、そのウェブアプリの URL を設定してください。通信処理は submission/client.js にあります。名簿、提出コード、実際の提出記録、サーバー側のコードは同梱していません。

このブランチは独立したスナップショットです。変更を本番へ反映する際は main の commercial 配下へ必要な変更だけを移し、本番用の設定を維持してください。
