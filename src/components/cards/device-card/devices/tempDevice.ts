import { Device } from "./device";
import activeIcon from "../assets/fire-flame-curved.svg";
import icon from "../assets/fire-flame-curved.svg";

const tempDevice = new Device();

tempDevice.name = "Temperature";
tempDevice.activeIcon = activeIcon;
tempDevice.disableIcon = icon;
tempDevice.withValue = true;
tempDevice.withTurnOffOnButton = false;
tempDevice.activeColor = "#dd370d";

export default tempDevice;
