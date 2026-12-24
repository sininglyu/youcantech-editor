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
npx webpack

# Keep only the editor page: drop source maps and the example pages.
cd build
find . -name '*.map' -delete
rm -f blocks-only.html blocksonly.js* \
    compatibility-testing.html compatibilitytesting.js* \
    player.html player.js* \
    site-maintenance.html sitemaintenance.js* \
    standalone.html guistandalone.js*
