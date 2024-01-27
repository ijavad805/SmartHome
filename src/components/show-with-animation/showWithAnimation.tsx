import classes from "./style.module.scss";

interface IProps {
    delay: number;
    children?: React.ReactNode;
    className?: string;
    onClick?: () => void;
}
export const ShowWithAnimation: React.FC<IProps> = props => {
    return (
        <div
            className={`${classes.showWithAnimation} ${props.className}`}
            onClick={props.onClick}
            style={{ animationDelay: `${props.delay}ms` }}>
            {props.children}
        </div>
    );
};
