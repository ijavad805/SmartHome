import { ShowWithAnimation } from "components/show-with-animation";
import classes from "./style.module.scss";
import { useResponsive } from "helper";

interface IProps {
    children: React.ReactNode;
    className?: string;
    animation: {
        delay: number;
    };
    onClick?: () => void;
    sidebar?: React.ReactNode;
    contentClassName?: string;
    title?: string;
    extra?: React.ReactNode;
}
export const BaseCard: React.FC<IProps> = props => {
    const { responsiveClasses } = useResponsive();
    return (
        <ShowWithAnimation
            delay={props.animation.delay}
            className={`${classes.baseCard} ${props.className} ${responsiveClasses(
                classes.tablet,
                classes.mobile
            )} `}
            onClick={props.onClick}>
            {(props.title || props.extra) && (
                <div className={classes.header}>
                    <div className={classes.title}>{props.title}</div>
                    <div className={classes.extra}>{props.extra}</div>
                </div>
            )}
            <div className={classes.body}>
                <div className={`${classes.content} ${props.contentClassName}`}>
                    {props.children}
                </div>
                {props.sidebar && (
                    <div className={classes.sidebar}>
                        <div className={classes.sidebarBody}>{props.sidebar}</div>
                    </div>
                )}
            </div>
        </ShowWithAnimation>
    );
};
