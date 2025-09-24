import { useEffect, useState } from "react";

const useDeviceType = (breakpoint = 650) => {
  const [deviceType, setDeviceType] = useState({
    isMobile: window.innerWidth < breakpoint,
    isDesktop: window.innerWidth >= breakpoint,
  });

  useEffect(() => {
    const handleResize = () => {
      setDeviceType({
        isMobile: window.innerWidth < breakpoint,
        isDesktop: window.innerWidth >= breakpoint,
      });
    };

    window.addEventListener("resize", handleResize);

    // Clean up
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [breakpoint]);

  return deviceType;
};

export default useDeviceType;
