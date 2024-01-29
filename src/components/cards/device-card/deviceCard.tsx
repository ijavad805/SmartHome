import { useEffect, useState, useMemo } from "react";
import { devices } from "./devices";
import classes from "./style.module.scss";
import { Switch } from "antd";
import Slider from "react-slider";
import { BaseCard } from "../base-card";
import { ReactSVG } from "react-svg";
import { SwapOutlined } from "@ant-design/icons";
import { useResponsive } from "helper";

interface IProps {
    device: keyof typeof devices;
    active?: boolean;
    value?: number;
    onChange?: (active?: boolean, value?: number) => void;
    renderKey: number;
}

export const DeviceCard: React.FC<IProps> = props => {
    const [active, setActive] = useState<boolean>(props.active ? props.active : false);
    const [value, setValue] = useState<number>(props.value ? props.value : 0);
    const [showValue, setShowValue] = useState<boolean>(false);
    const device = useMemo(() => devices[props.device], []);
    const { responsiveClasses } = useResponsive();

    useEffect(() => props?.onChange && props?.onChange(active, value), [value, active]);

    return (
        <BaseCard
            className={`${classes.deviceCard}  ${
                showValue ? classes.showValue : ""
            } ${responsiveClasses(classes.tablet, classes.mobile)}`}
            animation={{ delay: props.renderKey * 100 }}>
            <div className={classes.container}>
                <div className={classes.body}>
                    <div className={classes.icon}>
                        <ReactSVG
                            src={device.getIcon(active, value)}
                            beforeInjection={svg => {
                                svg.classList.add(classes.svg);
                                svg.setAttribute(
                                    "style",
                                    `fill: ${active ? device.getColor(value) : "#000"}`
                                );
                            }}
                        />
                    </div>
                    <div className={classes.detail}>
                        <div className={classes.name}>{device.name}</div>
                        <div className={classes.lastActivate}>
                            {active ? (
                                <span>Active since 36 minutes ago</span>
                            ) : (
                                <span>Active since June 28 2023</span>
                            )}
                        </div>
                        <div className={`${classes.value}`}>
                            {device.withValue && (
                                <Slider
                                    onChange={value => {
                                        setValue(value);
                                        if (value > 0) {
                                            setActive(true);
                                        }
                                    }}
                                    step={1}
                                    max={100}
                                    min={0}
                                    value={value}
                                    className={classes.slider}
                                    thumbClassName={classes.sliderThumb}
                                    ariaLabelledby="slider-label"
                                    trackClassName={classes.sliderTrack}
                                    renderThumb={(props, state) => <div {...props} />}
                                />
                            )}
                        </div>
                    </div>
                    <div className={classes.status}>
                        <Switch
                            size="small"
                            checked={active}
                            onChange={checked => {
                                setActive(checked);
                                if (checked === false) {
                                    setShowValue(false);
                                }
                            }}
                        />
                        {device.withValue && (
                            <div className={classes.switchToValue}>
                                {active ? `${value}%` : "-"}
                                <SwapOutlined onClick={() => setShowValue(p => !p)} />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </BaseCard>
    );
};
