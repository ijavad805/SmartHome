import { Device } from "./device";
import activeIcon from "../assets/volume.svg";
import icon from "../assets/volume-slash.svg";
import iconVolume0 from "../assets/volume-xmark.svg";
import iconVolume1 from "../assets/volume-low.svg";
import iconVolume100 from "../assets/volume-high.svg";

const speakerDevice = new Device();

speakerDevice.name = "Volume";
speakerDevice.activeIcon = activeIcon;
speakerDevice.disableIcon = icon;
speakerDevice.withValue = true;
speakerDevice.activeColor = "#297bbe";

speakerDevice.addStep(0, iconVolume0);
speakerDevice.addStep(1, iconVolume1);
speakerDevice.addStep(50, activeIcon);
speakerDevice.addStep(100, iconVolume100);

export default speakerDevice;
