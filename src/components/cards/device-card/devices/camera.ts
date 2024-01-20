import { Device } from "./device";
import activeIcon from "../assets/camera-cctv.svg";
import icon from "../assets/camera-cctv.svg";

const cameraDevice = new Device();

cameraDevice.name = "Camera";
cameraDevice.activeIcon = activeIcon;
cameraDevice.disableIcon = icon;
cameraDevice.withValue = false;
cameraDevice.activeColor = "#297bbe";

export default cameraDevice;
