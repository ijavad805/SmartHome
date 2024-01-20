import { Device } from "./device";
import activeIcon from "../assets/lightbulb-on.svg";
import icon from "../assets/lightbulb.svg";

const bulbDevice = new Device();

bulbDevice.name = "Lights"
bulbDevice.activeIcon = activeIcon;
bulbDevice.disableIcon = icon;
bulbDevice.withValue = true;
bulbDevice.activeColor = "#ebc310";

export default bulbDevice;