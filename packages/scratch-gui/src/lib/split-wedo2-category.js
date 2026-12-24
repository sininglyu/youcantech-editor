const WEDO2_ID = 'wedo2';
const SENSORS_ID = 'wedo2Sensors';

const SENSOR_OPCODES = [
    'wedo2_whenDistance',
    'wedo2_whenTilted',
    'wedo2_getDistance',
    'wedo2_isTilted',
    'wedo2_getTiltAngle'
];

// Menus used only by sensor blocks, so their dropdowns match the sensor blocks' colour.
const SENSOR_MENUS = [
    'wedo2_menu_OP',
    'wedo2_menu_TILT_DIRECTION_ANY',
    'wedo2_menu_TILT_DIRECTION'
];

// Motor blocks are green and sensor blocks orange, like the original LEGO WeDo 2.0 software. The shades are
// darker than Operators' green and Control's and Variables' orange so the categories stay apart.
const WEDO2_COLORS = {
    motor: {
        colourPrimary: '#229954',
        colourSecondary: '#1E8A4B',
        colourTertiary: '#19733F',
        colourQuaternary: '#19733F'
    },
    sensors: {
        colourPrimary: '#E8590C',
        colourSecondary: '#D04F0A',
        colourTertiary: '#B04308',
        colourQuaternary: '#B04308'
    }
};

/**
 * Give the WeDo 2.0 blocks the Motor colour, and the sensor blocks and their menus a separate `wedo2Sensors` block
 * style, which the caller fills with the Sensors colour.
 * @param {object} categoryInfo - the WeDo 2.0 category info from the VM's EXTENSION_ADDED event.
 * @returns {object} a copy of the category info with the new colours and styles.
 */
const colorWedo2Blocks = categoryInfo => {
    const styleSensors = (entries, types) => entries.map(entry => (
        entry.json && types.includes(entry.json.type) ?
            {...entry, json: {...entry.json, style: SENSORS_ID}} :
            entry
    ));
    return {
        ...categoryInfo,
        color1: WEDO2_COLORS.motor.colourPrimary,
        color2: WEDO2_COLORS.motor.colourSecondary,
        color3: WEDO2_COLORS.motor.colourTertiary,
        blocks: styleSensors(categoryInfo.blocks, SENSOR_OPCODES),
        menus: styleSensors(categoryInfo.menus, SENSOR_MENUS)
    };
};

const setCategoryColors = (category, colors) => {
    category.setAttribute('colour', colors.colourPrimary);
    // The category's secondaryColour matches the blocks' tertiary colour; both are used for borders.
    category.setAttribute('secondaryColour', colors.colourTertiary);
};

/**
 * Split the WeDo 2.0 extension category into a "Motor" category and a "Sensors" category.
 * The blocks keep their `wedo2_` opcodes, so projects and the VM are unaffected. The Motor category keeps the
 * `wedo2` id, which the connection status button and connection modal are keyed on.
 * @param {Array.<object>} categoriesXML - `{id, xml}` for each extension category, from the VM's getBlocksXML.
 * @param {object} names - translated category names.
 * @param {string} names.motor - name for the motor category.
 * @param {string} names.sensors - name for the sensors category.
 * @returns {Array.<object>} the categories, with the WeDo 2.0 category replaced by the two new ones.
 */
const splitWedo2Category = (categoriesXML, names) => {
    const index = categoriesXML.findIndex(category => category.id === WEDO2_ID);
    if (index === -1) return categoriesXML;

    const parser = new DOMParser();
    const serializer = new XMLSerializer();

    const motorDom = parser.parseFromString(categoriesXML[index].xml, 'text/xml');
    const motor = motorDom.documentElement;
    const sensors = motor.cloneNode(true);

    for (const block of Array.from(motor.children)) {
        if (SENSOR_OPCODES.includes(block.getAttribute('type'))) motor.removeChild(block);
    }
    for (const block of Array.from(sensors.children)) {
        if (!SENSOR_OPCODES.includes(block.getAttribute('type'))) sensors.removeChild(block);
    }

    motor.setAttribute('name', names.motor);
    sensors.setAttribute('name', names.sensors);
    sensors.setAttribute('toolboxitemid', SENSORS_ID);
    sensors.removeAttribute('showStatusButton');
    setCategoryColors(motor, WEDO2_COLORS.motor);
    setCategoryColors(sensors, WEDO2_COLORS.sensors);

    const result = categoriesXML.slice();
    result.splice(index, 1,
        {id: WEDO2_ID, xml: serializer.serializeToString(motor)},
        {id: SENSORS_ID, xml: serializer.serializeToString(sensors)}
    );
    return result;
};

export {
    SENSORS_ID as WEDO2_SENSORS_ID,
    WEDO2_COLORS,
    colorWedo2Blocks,
    splitWedo2Category as default
};
