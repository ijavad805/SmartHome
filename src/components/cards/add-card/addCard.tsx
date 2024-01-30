import classes from "./style.module.scss";
import React from "react";

interface IProps {
    children: React.ReactNode;
    style?: React.CSSProperties;
    className?: string;
}
export const AddCard = React.forwardRef<HTMLDivElement,IProps>((props , ref) => {
    return (
        <div className={`${classes.Add} ${props.className}`} style={props.style} ref={ref}>
            {props.children}
        </div>
    );
});
