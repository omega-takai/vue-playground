# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```sh
pnpm install           # 依存関係のインストール
pnpm dev               # 開発サーバーの起動 (hot-reload)
pnpm build             # 本番ビルド (型チェック + バンドル)
pnpm preview           # ビルド結果のプレビュー
pnpm lint              # ESLint + Prettier によるコードチェック
pnpm format            # Prettier によるフォーマット
```

## アーキテクチャ

- **フレームワーク**: Vue 3 + Vite
- **状態管理**: Pinia (Composition API style)
- **ルーティング**: Vue Router (history mode)
- **言語**: TypeScript (vue-tsc for `.vue` files)

## プロジェクト構造

```
src/
├── main.ts              # Vueアプリケーションのエントリーポイント
├── App.vue              # ルートコンポーネント (router-view を含む)
├── router/
│   └── index.ts         # Vue Router 設定
├── stores/
│   └── counter.ts       # Pinia コンターストア (サンプル)
└── views/
    ├── HomeView.vue     # ホームページ (パス一覧)
    └── TextWidthComparison.vue  # 文字幅比較ツール
```

## 特徴

- Google Fonts (Noto Sans JP) を使用した日本語対応フォント
- 文字幅測定ツール: `getBoundingClientRect()` と `document.fonts.ready` を使用した正確なテキスト幅測定
- 全角/半角文字の自動カウント
- 基準文字数に応じた視線誘導（赤い縦線）

## 設定

- **Vite base**: `/vue-playground/` (GitHub Pages用)
- **TypeScript**: tsconfig.app.json でパスエイリアス `@/*` → `./src/*`
- **Linting**: Oxlint + ESLint + eslint-config-prettier
