import { Device } from "./device";
import activeIcon from "../assets/plug.svg";
import icon from "../assets/plug.svg";

const plugDevice = new Device();

plugDevice.name = "Outlets";
plugDevice.activeIcon = activeIcon;
plugDevice.disableIcon = icon;
plugDevice.withValue = false;
plugDevice.activeColor = "#297bbe";

export default plugDevice;
