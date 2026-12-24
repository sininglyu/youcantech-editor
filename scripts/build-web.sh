#!/usr/bin/env bash
# Build the editor as a static website in packages/scratch-gui/build, for hosting it (see vercel.json).
set -euo pipefail

cd "$(dirname "$0")/.."
export NODE_ENV=production

# Write the micro:bit files the editor's build imports. npm normally does this on install, but skips it where
# install scripts are not allowed, as on Vercel.
npm run prepare --workspace packages/scratch-gui

# The editor imports these packages' built output, so they are built first, in dependency order.
for package in task-herder scratch-storage scratch-svg-renderer scratch-paint scratch-render scratch-vm; do
    npm run build --workspace "packages/$package"
done

cd packages/scratch-gui
rm -rf build
npx webpack --config webpack.web.config.js
# Drop the source maps copied in with the VM's extension worker.
find build -name '*.map' -delete
