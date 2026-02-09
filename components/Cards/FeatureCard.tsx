import { FeatureCardProps } from "@/types/FeatureCardProps";
import React from "react";

const FeatureCard: React.FC<FeatureCardProps> = ({
  icon: Icon,
  title,
  description,
}) => (
  <div className="bg-white  rounded-2xl p-6 lg:p-8 border border-gray-100 hover:border-red-primary/20 transition-all duration-300 hover:shadow-lg w-full h-full">
    {/*Icon + Title */}
    <div className="flex items-start gap-4">
      {/*ICON */}
      <div className="w-12 h-12 lg:w-14 lg:h-14 shrink-0 flex items-center justify-center rounded-full bg-red-tertiary">
        <Icon className="w-6 h-6 text-red-primary" />
      </div>

      {/*TITLE */}
      <h3 className="font-semibold text-lg lg:text-xl text-black-primary leading-snug wrap-break-word">
        {title}
      </h3>
    </div>
    {/* DESCRIPTION */}
    <p className="mt-4 text-sm lg:text-base text-black-secondary leading-relaxed wrap-break-word">
      {description}
    </p>
  </div>
);

export default FeatureCard;
