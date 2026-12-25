const test = require('tap').test;
const BlockType = require('../../src/extension-support/block-type');
const Runtime = require('../../src/engine/runtime');
const WeDo2 = require('../../src/extensions/scratch3_wedo2/index.js');

test('reporters have no monitor checkbox, since the editor has no stage to show monitors on', t => {
    const reporters = new WeDo2(new Runtime()).getInfo().blocks
        .filter(block => block.blockType === BlockType.REPORTER);
    t.same(reporters.map(block => block.opcode), ['getDistance', 'getTiltAngle']);
    reporters.forEach(block => t.equal(block.disableMonitor, true, block.opcode));
    t.end();
});
