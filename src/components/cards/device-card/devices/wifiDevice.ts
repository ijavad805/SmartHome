import { Device } from "./device";
import activeIcon from "../assets/wifi.svg";
import icon from "../assets/wifi-slash.svg";

const wifiDevice = new Device();

wifiDevice.name = "Wifi";
wifiDevice.activeIcon = activeIcon;
wifiDevice.disableIcon = icon;
wifiDevice.withValue = false;
wifiDevice.activeColor = "#297bbe";

export default wifiDevice;
