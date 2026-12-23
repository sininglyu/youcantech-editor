import {defineMessages, FormattedMessage} from 'react-intl';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import React from 'react';

import Box from '../box/box.jsx';
import Dots from './dots.jsx';
import helpIcon from './icons/help.svg';
import backIcon from './icons/back.svg';

import styles from './connection-modal.css';

const reasonMessages = defineMessages({
    bluetoothOff: {
        defaultMessage: 'Bluetooth is turned off. Turn on Bluetooth on this tablet or computer, then try again.',
        description: 'The robot connection failed because Bluetooth is off or missing on this device.',
        id: 'yct.connection.error.bluetoothOff'
    },
    bluetoothBlocked: {
        defaultMessage: 'The browser is not allowed to use Bluetooth. Allow Bluetooth for this page, then try again.',
        description: 'The robot connection failed because the browser blocked Bluetooth for this page.',
        id: 'yct.connection.error.bluetoothBlocked'
    },
    connectFailed: {
        defaultMessage: 'Could not connect to the robot. Make sure it is turned on and close by, then try again.',
        description: 'The robot was picked, but connecting to it failed.',
        id: 'yct.connection.error.connectFailed'
    },
    generic: {
        defaultMessage: 'Oops, looks like something went wrong.',
        description: 'The device connection process has encountered an error.',
        id: 'gui.connection.error.errorMessage'
    }
});

const ErrorStep = props => (
    <Box className={styles.body}>
        <Box className={styles.activityArea}>
            <Box className={styles.centeredRow}>
                <div className={styles.peripheralActivity}>
                    <img
                        className={styles.peripheralActivityIcon}
                        src={props.connectionIconURL}
                    />
                </div>
            </Box>
        </Box>
        <Box className={styles.bottomArea}>
            <div className={classNames(styles.bottomAreaItem, styles.instructions)}>
                <FormattedMessage {...(reasonMessages[props.errorReason] || reasonMessages.generic)} />
            </div>
            <Dots
                error
                className={styles.bottomAreaItem}
                total={3}
            />
            <Box className={classNames(styles.bottomAreaItem, styles.buttonRow)}>
                <button
                    className={styles.connectionButton}
                    onClick={props.onScanning}
                >
                    <img
                        className={classNames(styles.buttonIconLeft, styles.buttonIconBack)}
                        src={backIcon}
                    />
                    <FormattedMessage
                        defaultMessage="Try again"
                        description="Button to initiate trying the device connection again after an error"
                        id="gui.connection.error.tryagainbutton"
                    />
                </button>
                <button
                    className={styles.connectionButton}
                    onClick={props.onHelp}
                >
                    <img
                        className={styles.buttonIconLeft}
                        src={helpIcon}
                    />
                    <FormattedMessage
                        defaultMessage="Help"
                        description="Button to view help content"
                        id="gui.connection.error.helpbutton"
                    />
                </button>
            </Box>
        </Box>
    </Box>
);

ErrorStep.propTypes = {
    connectionIconURL: PropTypes.string.isRequired,
    errorReason: PropTypes.oneOf(['bluetoothOff', 'bluetoothBlocked', 'connectFailed']),
    onHelp: PropTypes.func,
    onScanning: PropTypes.func
};

export default ErrorStep;
