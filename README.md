# IgxGrid 列固定の位置を指定する。

IgxGrid で固定した列を、グリッドの左側と右側のどちらに表示するかを切り替えるサンプルです。
IgxGrid の `pinning` プロパティに `IPinningConfig` を渡し、その `columns` に `ColumnPinningPosition.Start` または `ColumnPinningPosition.End` を指定すると、列を固定する位置を決められます。
画面上部のスイッチで固定位置を切り替えられます。列は、ツールバーのピン固定ボタンから固定します。

詳しい解説は、KB 記事「[IgxGrid 列固定の位置を指定する。](https://kb.jp.infragistics.com/?p=3323)」を参照してください。

## ポイント

- [src/app/home/home.ts](src/app/home/home.ts): `pinningConfig` シグナルに `{ columns: ColumnPinningPosition.Start }` を持たせ、スイッチの操作で `Start` と `End` を入れ替えています。
- [src/app/home/home.html](src/app/home/home.html): IgxGrid の `[pinning]` に `pinningConfig()` を渡し、列固定用の `igx-grid-toolbar-pinning` を含むツールバーを配置しています。
- [src/app/home/customers.ts](src/app/home/customers.ts): グリッドに表示するデータです。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```
