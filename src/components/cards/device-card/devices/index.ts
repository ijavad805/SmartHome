import airConditionerDevice from "./airConditioner";
import bulbDevice from "./bulbDevice";
import cameraDevice from "./camera";
import plugDevice from "./plug";
import speakerDevice from "./speakerDevice";
import tempDevice from "./tempDevice";
import wifiDevice from "./wifiDevice";

export const devices = {
    bulb: bulbDevice,
    wifi: wifiDevice,
    speaker: speakerDevice,
    temp: tempDevice,
    plug: plugDevice,
    camera: cameraDevice,
    airConditioner: airConditionerDevice,
};
