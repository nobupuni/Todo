# Todo App

React + Vite で作成されたシンプルな Todo アプリケーション。

## 機能

- ✅ タスクの追加
- ✅ カテゴリの選択・作成
- ✅ カテゴリ別フィルタリング・表示
- ✅ タスクの完了状態切り替え
- ✅ タスクの削除
- ✅ 統計情報表示（全タスク数、完了数、未完了数）
- ✅ ローカルストレージでのデータ永続化
- ✅ バックアップ・復元機能（JSON ファイル）
- ✅ レスポンシブデザイン

## データ管理

### ローカルストレージについて

- すべての Todo データとカテゴリ情報はブラウザのローカルストレージに自動保存されます
- ブラウザを閉じてもデータは保持されます
- 複数のタブ間では独立したデータになります

### バックアップと復元

右上の「⚙️」メニューからデータ管理機能にアクセス可能：

- **バックアップ**: 📥 JSON ファイルとしてダウンロード
- **復元**: 📤 保存した JSON ファイルをアップロード
- **リセット**: 🗑️ すべてのデータを削除（確認画面あり）

## インストール

```bash
npm install
```

## 開発サーバー実行

```bash
npm run dev
```

`http://localhost:5173` でアプリケーションが起動します。

## ビルド

```bash
npm run build
```

## プレビュー

```bash
npm run preview
```

## GitHub Pages へのデプロイ

このアプリケーションは GitHub Pages で無料ホスティング可能です。

### セットアップ手順

1. **GitHub リポジトリを作成**
   - GitHub で新しいリポジトリを作成（リポジトリ名: `Todo`）
   - https://github.com/new にアクセス

2. **ローカルリポジトリを初期化**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

3. **設定を更新**
   - `vite.config.js` の `base` をリポジトリ名に合わせる
     ```javascript
     base: '/Todo/',  // リポジトリ名に変更
     ```
   - `package.json` の `homepage` を更新
     ```json
     "homepage": "https://your-github-username.github.io/Todo/"
     ```

4. **必要なパッケージをインストール**
   ```bash
   npm install --save-dev gh-pages
   ```

5. **GitHub にプッシュ**
   ```bash
   git remote add origin https://github.com/your-github-username/Todo.git
   git branch -M main
   git push -u origin main
   ```

6. **デプロイファイルをビルド & アップロード**
   ```bash
   npm run deploy
   ```

7. **GitHub ページ設定を確認**
   - リポジトリの Settings → Pages
   - Source が "gh-pages" ブランチに設定されていることを確認
   - 数分待つと `https://your-github-username.github.io/Todo/` でアクセス可能

### デプロイ後の更新

新しい機能を追加したら、以下のコマンドで再度デプロイ：

```bash
git add .
git commit -m "Update features"
git push

npm run deploy
```
