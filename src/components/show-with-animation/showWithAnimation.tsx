import { useResponsive } from "helper";
import classes from "./style.module.scss";

interface IProps {
    delay: number;
    children?: React.ReactNode;
    className?: string;
    onClick?: () => void;
}
export const ShowWithAnimation: React.FC<IProps> = props => {
    const { responsiveClasses } = useResponsive();
    return (
        <div
            className={`${classes.showWithAnimation} ${props.className} ${responsiveClasses(
                classes.tablet,
                classes.mobile
            )}`}
            onClick={props.onClick}
            style={{ animationDelay: `${props.delay}ms` }}>
            {props.children}
        </div>
    );
};
