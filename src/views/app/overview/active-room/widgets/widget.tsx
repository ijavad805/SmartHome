import { BaseCard } from "components/cards";
import classes from "./style.module.scss";
import cameraCCtv from "./icons/camera-cctv.svg";
import airConditioner from "./icons/air-conditioner.svg";
import { Camera } from "./camera/camera";
import { AirConditioner } from "./air-conditioner";
import { Segmented } from "antd";
import { ReactSVG } from "react-svg";
import { useState } from "react";

const widgets = [
    {
        name: "Camera",
        icon: (
            <ReactSVG
                src={cameraCCtv}
                beforeInjection={props => {
                    props.classList.add(classes.svg);
                }}
            />
        ),
        component: <Camera />,
    },
    {
        name: "Air Conditioner",
        icon: (
            <ReactSVG
                src={airConditioner}
                beforeInjection={props => {
                    props.classList.add(classes.svg);
                }}
            />
        ),
        component: <AirConditioner />,
    },
];
interface IProps {}
export const Widgets = () => {
    const [active, setActive] = useState<string>(widgets[0].name);

    return (
        <BaseCard className={classes.widgetCard} animation={{ delay: 0 }}>
            <div className={classes.header}>
                <Segmented
                    options={widgets.map(widget => ({
                        icon: widget.icon,
                        value: widget.name,
                        label: widget.name,
                        className: classes.segmentItem,
                    }))}
                    className={classes.segmented}
                    onChange={value => setActive(value.toString())}
                />
            </div>
            <div className={classes.body}>{widgets.find(i => i.name === active)?.component}</div>
        </BaseCard>
    );
};
