# 使い方は README.md
# Docker 公式イメージ。2026-12-19 公開、Node.js 24.24.0。決まりは README.md の「イメージ」
ARG NODE_IMAGE=node:24-trixie-slim@sha256:fc3d17e5f2086c620cceb5410af6a7b1e44e6e3079865fbd991101784c896fe6
FROM ${NODE_IMAGE}

# マウントする場所を node ユーザーの所有で用意する(named volume がこの所有者を引き継ぐ)
USER root
RUN mkdir -p /app/node_modules /npm-cache \
 && chown node:node /app /app/node_modules /npm-cache

# npm の設定。環境変数は app/.npmrc より優先される
ENV npm_config_cache=/npm-cache \
    npm_config_min_release_age=7 \
    npm_config_strict_allow_scripts=true \
    npm_config_dangerously_allow_all_scripts=false \
    npm_config_allow_git=none \
    npm_config_allow_remote=none \
    npm_config_save_exact=true \
    npm_config_registry=https://registry.npmjs.org/ \
    npm_config_update_notifier=false

USER node
WORKDIR /app
