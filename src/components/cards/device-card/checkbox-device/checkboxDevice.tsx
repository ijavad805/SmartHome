import { ReactSVG } from "react-svg";
import { devices } from "../devices";
import classes from "./style.module.scss";
import React, { useMemo } from "react";
import { Switch } from "antd";

interface IProps {
    value: boolean;
    onChange: (val: boolean) => void;
    device: keyof typeof devices;
}
export const CheckboxDevice: React.FC<IProps> = props => {
    const device = useMemo(() => devices[props.device], []);

    return (
        <div
            className={`${classes.checkbox} ${props.value ? classes.active : ""}`}
            onClick={() => props.onChange(!props.value)}>
            <div className={classes.leftSide}>
                <div className={classes.icon}>
                    <ReactSVG
                        src={device.activeIcon}
                        beforeInjection={svg => {
                            svg.classList.add(classes.svg);
                            svg.setAttribute(
                                "style",
                                `fill: ${props.value ? device.getColor(0) : "#aaa"}`
                            );
                        }}
                    />
                </div>
                <div className={classes.text}>{device.name}</div>
            </div>
            <div className={classes.rightSide}>
                <Switch size="small" checked={props.value} />
            </div>
        </div>
    );
};
