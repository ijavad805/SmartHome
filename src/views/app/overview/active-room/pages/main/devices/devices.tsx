import { DeviceCard } from "components/cards/device-card";
import classes from "./style.module.scss";
import { PlusOutlined } from "@ant-design/icons";
import { AddCard } from "components/cards/add-card";
import { ShowWithAnimation } from "components";
import { useResponsive } from "helper";

export const Devices = () => {
    const { responsiveClasses } = useResponsive();
    return (
        <div className={`${classes.devices} ${responsiveClasses(classes.tablet, classes.mobile)}`}>
            <DeviceCard device="bulb" renderKey={0} active />
            <DeviceCard device="plug" renderKey={1} active />
            <DeviceCard device="speaker" renderKey={2} />
            <DeviceCard device="temp" renderKey={3} />
            <DeviceCard device="wifi" renderKey={4} />
            <DeviceCard device="camera" renderKey={5} />
            <DeviceCard device="airConditioner" renderKey={6} />
            <ShowWithAnimation delay={700}>
                <AddCard style={{ height: 100 }}>
                    <PlusOutlined />
                    <div className={classes.text}>ADD DEVICE</div>
                </AddCard>
            </ShowWithAnimation>
        </div>
    );
};
