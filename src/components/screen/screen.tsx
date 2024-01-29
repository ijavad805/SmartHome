import { ArrowLeftOutlined, RightOutlined } from "@ant-design/icons";
import classes from "./style.module.scss";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Text } from "components/text";
import { useResponsive } from "helper";

interface IProps {
    title: string;
    children: React.ReactNode;
    backBtn?:
        | {
              onClick?: () => void;
          }
        | boolean;
    withDarkBg?: boolean;
    className?: string;
}
export const Screen: React.FC<IProps> = props => {
    const navigation = useNavigate();
    const { responsiveClasses } = useResponsive();

    useEffect(() => {
        window.document.title = props.title;
    }, [props.title]);

    return (
        <div
            className={`${classes.screen} ${props.withDarkBg ? classes.withDarkBg : ""} ${
                props.className
            } ${responsiveClasses(classes.tablet, classes.mobile)}`}>
            <div className={classes.header}>
                {props.backBtn && (
                    <div
                        className={classes.backBtn}
                        onClick={() => {
                            if (typeof props.backBtn !== "boolean") {
                                props.backBtn?.onClick && props.backBtn?.onClick();
                            } else {
                                navigation(-1);
                            }
                        }}>
                        <ArrowLeftOutlined />
                    </div>
                )}
                <Text className={classes.title} tx={props.title} preset="header" />
            </div>
            <div className={classes.body}>{props.children}</div>
        </div>
    );
};
