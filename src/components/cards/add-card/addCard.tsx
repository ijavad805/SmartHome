import classes from "./style.module.scss";

interface IProps {
    children: React.ReactNode;
    style?: React.CSSProperties;
    className?: string;
}
export const AddCard = (props: IProps) => {
    return (
        <div className={`${classes.Add} ${props.className}`} style={props.style}>
            {props.children}
        </div>
    );
};
