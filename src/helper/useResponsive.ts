import { useEffect, useState } from "react";

export const useResponsive = () => {
    const [width, setWidth] = useState(window.innerWidth);

    const handleWindowSizeChange = () => {
        setWidth(window.innerWidth);
    };

    const responsiveClasses = (tablet: string, mobile: string) => {
        if (isMobile) return mobile;
        if (isTablet) return tablet;
    };

    useEffect(() => {
        window.addEventListener("resize", handleWindowSizeChange);

        return () => {
            window.removeEventListener("resize", handleWindowSizeChange);
        };
    }, []);

    const isMobile = width < 768;
    const isTablet = width <= 1024;
    const isDesktop = width > 1024;

    return { isMobile, isTablet, isDesktop, responsiveClasses };
};
