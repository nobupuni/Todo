# React + Vite Todo アプリプロジェクト

## プロジェクト概要

React + Vite で作成されたフロントエンド専用の Todo アプリケーション。

## セットアップ完了

✅ プロジェクト初期化  
✅ 依存関係インストール  
✅ React コンポーネント実装  
✅ スタイリング（CSS）完成  
✅ カテゴリ機能実装
✅ ローカルストレージデータ永続化
✅ バックアップ・復元機能
✅ 開発サーバー起動

## 機能

- タスク追加
- カテゴリ選択・作成
- カテゴリ別フィルタリング・管理
- タスク完了状態の切り替え
- タスク削除
- 統計情報表示（全タスク数、完了数、未完了数）
- ローカルストレージ自動保存
- バックアップ・復元（JSON ファイル）

## 開発コマンド

```bash
npm run dev      # 開発サーバー起動
npm run build    # プロダクションビルド
npm run preview  # ビルドのプレビュー
```

## ファイル構成

```
.
├── index.html          # HTML エントリポイント
├── package.json        # 依存関係と スクリプト
├── vite.config.js      # Vite 設定
├── src/
│   ├── main.jsx       # React エントリポイント
│   ├── App.jsx        # メインコンポーネント
│   ├── App.css        # アプリケーションスタイル
│   ├── index.css      # グローバルスタイル
└── public/            # 公開ファイル

```

## アクセス

開発サーバー: `http://localhost:5173/`

### インターネット経由でのアクセス

**GitHub Pages で無料実装中**

1. GitHub リポジトリを作成（リポジトリ名: `Todo`）
2. 設定ファイルの `base` パスと `homepage` URL を更新
3. `npm install --save-dev gh-pages` でパッケージをインストール
4. `npm run deploy` でデプロイ
5. `https://your-github-username.github.io/Todo/` でアクセス可能

詳細は README.md の「GitHub Pages へのデプロイ」セクションを参照してください。

### UIガイド

- タイトル右上の「⚙️」ボタンでデータ管理メニュー表示
- メニューからバックアップ、復元、リセットが可能
