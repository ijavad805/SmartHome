import React, { useEffect, useState } from "react";
import { useResponsive } from "./useResponsive";

interface IProps {
    start: number;
    end: number;
    endLine: number;
    ref: React.RefObject<HTMLDivElement | null>;
    style: (progress: number, n: number) => React.CSSProperties;
}
export const useParallax = (props: IProps) => {
    const { isMobile } = useResponsive();
    useEffect(() => {
        if (isMobile) {
            const handleScroll = () => {
                const position = window.scrollY;
                const progress =
                    position / props.endLine > 0
                        ? position / props.endLine > 1
                            ? 1
                            : position / props.endLine
                        : 0;

                if (props.ref && props.ref.current) {
                    const n = Math.abs(props.start - progress * Math.abs(props.start - props.end));
                    const style = props.style(progress, n);
                    const styleString = Object.entries(style)
                        .map(([k, v]) => `${k}:${v}`)
                        .join(";");

                    props.ref.current.setAttribute("style", styleString);
                }
            };

            window.addEventListener("scroll", handleScroll);

            return () => {
                window.removeEventListener("scroll", handleScroll);
            };
        }
    }, []);
};
