import { Device } from "./device";
import activeIcon from "../assets/air-conditioner.svg";
import icon from "../assets/air-conditioner.svg";

const airConditionerDevice = new Device();

airConditionerDevice.name = "Air Conditioner";
airConditionerDevice.activeIcon = activeIcon;
airConditionerDevice.disableIcon = icon;
airConditionerDevice.withValue = false;
airConditionerDevice.activeColor = "#297bbe";

export default airConditionerDevice;
