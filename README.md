# You Can Tech WeDo 2.0 Editor

This is a modified Scratch editor for the **LEGO WeDo 2.0** robot, made by
[YouCanTech](https://www.youcantech.org) for young learners.

## Features

- **Motor and Sensors categories:** the WeDo 2.0 blocks are split into two simple groups.
- **Picture blocks:** most blocks show icons instead of words.
- **Connect Robot button:** one big button in the menu bar connects the robot and shows its name once connected.
- **No Scratch Link needed:** the robot connects over Bluetooth right in the browser (Chrome or Edge).

## Where things live

The editor is split across two packages: `packages/scratch-gui` (what you see) and `packages/scratch-vm` (what runs
the blocks and talks to the robot).

| What | File |
| - | - |
| Bluetooth connection in the browser | `scratch-gui/src/lib/web-bluetooth-link-socket.js` |
| Turning that connection on at startup, auto-loading WeDo 2.0 | `scratch-gui/src/lib/vm-manager-hoc.jsx` |
| Connect Robot button | `scratch-gui/src/containers/robot-connect-button.jsx`, `scratch-gui/src/components/robot-connect-button/` |
| Connection window and its error messages | `scratch-gui/src/containers/connection-modal.jsx`, `scratch-gui/src/components/connection-modal/` |
| Motor and Sensors categories | `scratch-gui/src/lib/split-wedo2-category.js` |
| Which block categories are shown | `scratch-gui/src/lib/make-toolbox-xml.js` |
| Picture versions of the flag, wait, repeat and forever blocks | `scratch-gui/src/lib/icon-blocks.js` |
| WeDo 2.0 blocks and their icons | `scratch-vm/src/extensions/scratch3_wedo2/index.js`, `scratch-vm/src/extensions/scratch3_wedo2/icons.js` |
| Bluetooth discovery and connection timeout | `scratch-vm/src/io/ble.js` |
| Menu bar (logo, green flag, Connect Robot) | `scratch-gui/src/components/menu-bar/menu-bar.jsx` |
| Editor layout (stage and extra tabs removed) | `scratch-gui/src/components/gui/gui.jsx` |

Messages written for this editor use ids that start with `yct.`, so Scratch's own translations don't replace them.

## Credits and license

This editor is built on [scratch-editor](https://github.com/scratchfoundation/scratch-editor) by the
[Scratch Foundation](https://www.scratchfoundation.org). Thank you to the Scratch Team and its open-source
contributors.

Like the original, this code is licensed under the [GNU Affero General Public License v3.0](LICENSE). If you run a
modified version for others to use, the AGPL requires you to make its source code available to them.

This project is not affiliated with, sponsored by, or endorsed by the Scratch Foundation or the LEGO Group. Scratch is
a trademark of the Scratch Foundation (see [TRADEMARK](TRADEMARK)). LEGO and WeDo are trademarks of the LEGO Group.
