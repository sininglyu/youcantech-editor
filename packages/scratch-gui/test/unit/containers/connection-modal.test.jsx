import React from 'react';
import {act, fireEvent} from '@testing-library/react';
import configureStore from 'redux-mock-store';
import {Provider} from 'react-redux';
import VM from '@scratch/scratch-vm';

import {renderWithIntl} from '../../helpers/intl-helpers.jsx';
import ConnectionModal from '../../../src/containers/connection-modal.jsx';

// The micro:bit firmware is bundled as a file URL by webpack, which Jest cannot load.
jest.mock('../../../src/lib/microbit-update', () => ({
    isMicroBitUpdateSupported: () => false,
    selectAndUpdateMicroBit: jest.fn()
}));

describe('ConnectionModal', () => {
    let vm;
    let store;

    const render = () => renderWithIntl(
        <Provider store={store}>
            <ConnectionModal vm={vm} />
        </Provider>
    );
    const namedError = name => {
        const error = new Error(name);
        error.name = name;
        return error;
    };
    const failRequest = error => act(() => {
        vm.emit('PERIPHERAL_REQUEST_ERROR', {extensionId: 'wedo2', error});
    });

    beforeEach(() => {
        vm = new VM();
        vm.getPeripheralIsConnected = jest.fn(() => false);
        vm.scanForPeripheral = jest.fn();
        vm.connectPeripheral = jest.fn();
        store = configureStore()({
            locales: {isRtl: false},
            scratchGui: {connectionModal: {extensionId: 'wedo2'}}
        });
        navigator.bluetooth = {requestDevice: jest.fn()};
    });

    afterEach(() => {
        delete navigator.bluetooth;
    });

    test('says when Bluetooth is turned off', () => {
        const {getByText} = render();
        failRequest(namedError('BluetoothOffError'));
        expect(getByText(/Bluetooth is turned off/)).toBeTruthy();
    });

    test('says when the browser blocks Bluetooth', () => {
        const {getByText} = render();
        failRequest(namedError('SecurityError'));
        expect(getByText(/not allowed to use Bluetooth/)).toBeTruthy();
    });

    test('says when the picked robot cannot be connected to', () => {
        const {getByText} = render();
        fireEvent.click(getByText('Start Searching'));
        act(() => {
            vm.emit('USER_PICKED_PERIPHERAL', {'robot-1': {peripheralId: 'robot-1', name: 'WeDo'}});
        });
        expect(vm.connectPeripheral).toHaveBeenCalledWith('wedo2', 'robot-1');
        failRequest({message: 'Connection failed'});
        expect(getByText(/Could not connect to the robot/)).toBeTruthy();
    });

    test('asks for a browser with Bluetooth when this one has none', () => {
        delete navigator.bluetooth;
        const {getByText} = render();
        failRequest(new Error('WebSocket failed'));
        expect(getByText('Use Google Chrome or Microsoft Edge')).toBeTruthy();
    });

    test('tells the user to turn on the robot when none was picked', () => {
        const {getByText} = render();
        fireEvent.click(getByText('Start Searching'));
        act(() => {
            vm.emit('PERIPHERAL_SCAN_TIMEOUT');
        });
        expect(getByText(/No robot found/)).toBeTruthy();
    });
});
