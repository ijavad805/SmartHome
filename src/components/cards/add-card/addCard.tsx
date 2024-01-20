import classes from "./style.module.scss";

interface IProps {
    children: React.ReactNode;
    style: React.CSSProperties;
}
export const AddCard = (props: IProps) => {
    return (
        <div className={classes.Add} style={props.style}>
            {props.children}
        </div>
    );
};
