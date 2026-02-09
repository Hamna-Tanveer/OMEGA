import React from "react";
import { curveProps } from "@/types/curveProps";

const Curve: React.FC<curveProps> = ({
  bottomColor = "#ffffff",
  topColor,
  height = "96px",
}) => {
  return (
    <div className="relative w-full overflow-hidden" style={{ height }}>
      <svg
        className="absolute bottom-0 w-full h-full"
        viewBox="0 0 1440 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <path
          d="M995.4 0C1178.94 0.000145986 1439.92 94.1275 1440 94.1572V95.9805H0V18.9756C0.150689 19.0583 165.725 109.85 440.428 94.1572C715.256 78.4573 774 0 995.4 0Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
};

export default Curve;
