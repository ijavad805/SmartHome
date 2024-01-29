import React, { useEffect, useState } from "react";

interface IProps {
    start: number;
    end: number;
    endLine: number;
    ref: HTMLDivElement;
    style: (progress: number, n: number) => React.CSSProperties;
}
export const useParallax = (props: IProps) => {
    useEffect(() => {
        const handleScroll = () => {
            const position = window.scrollY;
            const progress =
                position / props.endLine > 0
                    ? position / props.endLine > 1
                        ? 1
                        : position / props.endLine
                    : 0;

            if (props.ref) {
                const n = Math.abs(props.start - progress * Math.abs(props.start - props.end));
                const style = props.style(progress, n);
                const styleString = Object.entries(style)
                    .map(([k, v]) => `${k}:${v}`)
                    .join(";");

                props.ref.setAttribute("style", styleString);
            }
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);
};
