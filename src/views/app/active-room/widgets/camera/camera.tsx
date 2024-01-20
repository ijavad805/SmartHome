import { BaseCard } from "components/cards";
import classes from "./style.module.scss";
import camera from "./camera-slash.svg";
import { ReactSVG } from "react-svg";

export const Camera: React.FC = () => {
    return (
        <div className={classes.turnedOff}>
            <ReactSVG
                src={camera}
                beforeInjection={svg => {
                    svg.classList.add(classes.svg);
                }}
            />
            CAMERA IS <b>OFF</b>
            <div className={classes.description}>
                For watching you have to turn on camera first.
            </div>
        </div>
    );
};
