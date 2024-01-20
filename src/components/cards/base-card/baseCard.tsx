import classes from "./style.module.scss";

interface IProps {
    children: React.ReactNode;
    className?: string;
    animation: {
        delay: number;
    };
}
export const BaseCard: React.FC<IProps> = props => {
    return (
        <div
            className={`${classes.baseCard} ${props.className}`}
            style={{ animationDelay: `${props.animation?.delay}ms` }}>
            {props.children}
        </div>
    );
};
