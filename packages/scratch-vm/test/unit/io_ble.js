const test = require('tap').test;
const BLE = require('../../src/io/ble');

class FakeRuntime {
    constructor (socket) {
        this.socket = socket;
        this.emitted = [];
    }
    getScratchLinkSocket () {
        return this.socket;
    }
    emit (event, data) {
        this.emitted.push({event, data});
    }
}
FakeRuntime.PERIPHERAL_REQUEST_ERROR = 'PERIPHERAL_REQUEST_ERROR';
FakeRuntime.PERIPHERAL_SCAN_TIMEOUT = 'PERIPHERAL_SCAN_TIMEOUT';

const makeSocket = (props = {}) => Object.assign({
    setOnOpen () {},
    setOnClose () {},
    setOnError () {},
    setHandleMessage () {},
    sendMessage () {},
    open () {},
    isOpen: () => true
}, props);

const withFakeWindow = t => {
    const timers = [];
    global.window = {
        setTimeout: (fn, delay) => {
            timers.push({fn, delay});
            return timers.length;
        },
        clearTimeout: () => {}
    };
    t.teardown(() => {
        delete global.window;
    });
    return timers;
};

test('requestPeripheral times out discovery after 15 seconds', t => {
    const timers = withFakeWindow(t);
    const ble = new BLE(new FakeRuntime(makeSocket()), 'test', {filters: []}, () => {});
    ble.requestPeripheral();
    t.equal(timers.length, 1);
    t.equal(timers[0].delay, 15000);
    t.end();
});

test('requestPeripheral has no timeout when the socket shows its own peripheral chooser', t => {
    const timers = withFakeWindow(t);
    const ble = new BLE(
        new FakeRuntime(makeSocket({showsPeripheralChooser: true})), 'test', {filters: []}, () => {});
    ble.requestPeripheral();
    t.equal(timers.length, 0);
    t.end();
});

test('request errors are reported with the error that caused them', t => {
    withFakeWindow(t);
    const runtime = new FakeRuntime(makeSocket());
    const ble = new BLE(runtime, 'test', {filters: []}, () => {});
    const error = new Error('Bluetooth is off');
    ble._handleRequestError(error);
    t.same(runtime.emitted, [{
        event: 'PERIPHERAL_REQUEST_ERROR',
        data: {message: 'Scratch lost connection to', extensionId: 'test', error}
    }]);
    t.end();
});
