import { BulbOutlined, FireOutlined } from "@ant-design/icons";
import classes from "./style.module.scss";
import { useResponsive } from "helper";
import { useParallax } from "helper/useParallex";

interface IProps {
    name: string;
    image: React.ReactNode;
    activity?: number;
    tmp?: number;
    light?: number;
    active?: boolean;
}
export const RoomCard: React.FC<IProps> = props => {
    const { responsiveClasses, isDesktop } = useResponsive();
    const scale = useParallax({ start: 1, end: 0, endLine: 500 });
    const height = useParallax({ start: 200, end: 30, endLine: 500 });

    const style: React.CSSProperties = isDesktop
        ? {}
        : {
              height,
              transition: "unset",
              padding: "10px 0 10px 0",
          };

    return (
        <div
            className={`${classes.roomCard} ${
                props.active ? classes.active : ""
            } ${responsiveClasses(classes.tablet, classes.mobile)}`}
            style={style}>
            <div className={classes.detail} style={{ opacity: `${scale}` }}>
                {props.tmp && (
                    <div className={classes.item}>
                        <FireOutlined />
                        <div className={classes.val}>
                            <b>{props.tmp}</b> °C
                        </div>
                    </div>
                )}
                {props.light && (
                    <div className={classes.item}>
                        <BulbOutlined />
                        <div className={classes.val}>
                            <b>{props.light}</b> %
                        </div>
                    </div>
                )}
            </div>
            <div className={classes.image}>{props.image}</div>
            <div
                className={classes.roomName}
                style={{ transform: props.activity ? "translate(0, 19px)" : "translate(0, 10px)" }}>
                {props.name}
            </div>
            {props.activity && (
                <div className={classes.roomActivity}>
                    Activity <b>{props.activity}%</b>
                </div>
            )}
        </div>
    );
};
