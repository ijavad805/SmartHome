import Knob from "components/knob/knob";
import classes from "./style.module.scss";
import dropLetIcon from "./icons/droplet.svg";
import fanIcon from "./icons/fan.svg";
import snowBlowing from "./icons/snow-blowing.svg";
import repeatIcon from "./icons/repeat.svg";
import octagonXmark from "./icons/octagon-xmark.svg";
import housePersonLeave from "./icons/house-person-leave.svg";
import { ReactSVG } from "react-svg";
import { useState } from "react";
import { useResponsive } from "helper";

export const AirConditioner = () => {
    const [activeMode, setActiveMode] = useState(0);
    const [autoTurnOn, setAutoTurnOn] = useState(0);
    const { responsiveClasses } = useResponsive();

    return (
        <div
            className={`${classes.airConditioner} ${responsiveClasses(
                classes.tablet,
                classes.mobile
            )}`}>
            <div className={classes.knob}>
                <Knob format={value => <>{Math.round((value * 20) / 100 + 16)} °C</>} />
            </div>
            <div className={classes.rightSide}>
                <div className={classes.sectionTitle}>Mode</div>
                <div className={classes.mode}>
                    <ModeItem
                        name="AUTO MODE"
                        icon={
                            <ReactSVG
                                src={repeatIcon}
                                beforeInjection={props => props.classList.add(classes.svg)}
                            />
                        }
                        onClick={() => setActiveMode(0)}
                        active={activeMode === 0}
                    />
                    <ModeItem
                        name="COLD MODE"
                        icon={
                            <ReactSVG
                                src={snowBlowing}
                                beforeInjection={props => props.classList.add(classes.svg)}
                            />
                        }
                        onClick={() => setActiveMode(1)}
                        active={activeMode === 1}
                    />
                    <ModeItem
                        name="FAN MODE"
                        icon={
                            <ReactSVG
                                src={fanIcon}
                                beforeInjection={props => props.classList.add(classes.svg)}
                            />
                        }
                        onClick={() => setActiveMode(2)}
                        active={activeMode === 2}
                    />
                    <ModeItem
                        name="DRY MODE"
                        icon={
                            <ReactSVG
                                src={dropLetIcon}
                                beforeInjection={props => props.classList.add(classes.svg)}
                            />
                        }
                        onClick={() => setActiveMode(3)}
                        active={activeMode === 3}
                    />
                </div>

                <div className={classes.autoOff}>
                    <div className={classes.sectionTitle}>Auto turn off when room is empty?</div>
                    <div className={classes.mode}>
                        <ModeItem
                            name="No, keep on even room is empty"
                            icon={
                                <ReactSVG
                                    src={octagonXmark}
                                    beforeInjection={props => props.classList.add(classes.svg)}
                                />
                            }
                            onClick={() => setAutoTurnOn(0)}
                            active={autoTurnOn === 0}
                        />
                        <ModeItem
                            name="Yes, after leaving room turn it off"
                            icon={
                                <ReactSVG
                                    src={housePersonLeave}
                                    beforeInjection={props => props.classList.add(classes.svg)}
                                />
                            }
                            onClick={() => setAutoTurnOn(1)}
                            active={autoTurnOn === 1}
                        />
                        <ModeItem
                            name="Yes, but after 15 minutes turn it off"
                            icon={
                                <ReactSVG
                                    src={housePersonLeave}
                                    beforeInjection={props => props.classList.add(classes.svg)}
                                />
                            }
                            onClick={() => setAutoTurnOn(2)}
                            active={autoTurnOn === 2}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

interface IProps {
    name: string;
    icon: React.ReactNode;
    active: boolean;
    onClick: () => void;
}

const ModeItem: React.FC<IProps> = props => {
    const { responsiveClasses } = useResponsive();
    return (
        <div
            className={`${classes.modeItem} ${
                props.active ? classes.active : ""
            } ${responsiveClasses(classes.tablet, classes.mobile)}`}
            onClick={props.onClick}>
            {props.icon}
            <div className={classes.name}>{props.name}</div>
        </div>
    );
};
