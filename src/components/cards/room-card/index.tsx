import { BulbOutlined, FireOutlined } from "@ant-design/icons";
import classes from "./style.module.scss";

interface IProps {
    name: string;
    image: React.ReactNode;
    activity?: number;
    tmp?: number;
    light?: number;
    active?: boolean;
}
export const RoomCard: React.FC<IProps> = props => {
    return (
        <div className={`${classes.roomCard} ${props.active ? classes.active : ""}`}>
            <div className={classes.detail}>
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
            <div className={classes.roomName} style={{ transform: props.activity ? "translate(0, 19px)" : "translate(0, 10px)" }}>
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
