import { BulbOutlined, FireOutlined } from "@ant-design/icons";
import classes from "./style.module.scss";
import { useResponsive } from "helper";
import { useParallax } from "helper/useParallex";
import { useRef } from "react";

interface IProps {
    name: string;
    image: React.ReactNode;
    activity?: number;
    tmp?: number;
    light?: number;
    active?: boolean;
}
export const RoomCard: React.FC<IProps> = props => {
    const { responsiveClasses } = useResponsive();
    const activityRef = useRef<HTMLDivElement>(null);
    const detailRef = useRef<HTMLDivElement>(null);
    const mainCardRef = useRef<HTMLDivElement>(null);
    const nameRef = useRef<HTMLDivElement>(null);
    useParallax({
        start: 1,
        end: 0,
        endLine: 500,
        ref: activityRef,
        style(progress, n) {
            return {
                opacity: progress > 0.3 ? `${n}` : 0,
                display: progress === 1 ? "none" : "flex",
            };
        },
    });
    useParallax({
        start: 1,
        end: 0,
        endLine: 500,
        ref: detailRef,
        style(progress, n) {
            return {
                opacity: progress > 0.3 ? `${n}` : 0,
                display: progress === 1 ? "none" : "flex",
            };
        },
    });
    useParallax({
        start: 200,
        end: 30,
        endLine: 500,
        ref: mainCardRef,
        style(progress, n) {
            return {
                height: `${n}px`,
                padding: progress === 1 ? "10px 5px" : "20px",
            };
        },
    });
    useParallax({
        start: 19,
        end: 0,
        endLine: 500,
        ref: nameRef,
        style(progress, n) {
            return {
                transform: `translate(0, ${n}px) !important`,
            };
        },
    });
    return (
        <div
            className={`${classes.roomCard} ${
                props.active ? classes.active : ""
            } ${responsiveClasses(classes.tablet, classes.mobile)}`}
            ref={mainCardRef}>
            <div className={classes.detail} ref={detailRef}>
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
                ref={nameRef}
                style={{ transform: props.activity ? "translate(0, 19px)" : "translate(0, 10px)" }}>
                {props.name}
            </div>
            {props.activity && (
                <div className={classes.roomActivity} ref={activityRef}>
                    Activity <b>{props.activity}%</b>
                </div>
            )}
        </div>
    );
};
