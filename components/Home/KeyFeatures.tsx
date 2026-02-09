import { KeyFeatureProps } from "@/types/KeyFeatureProps";
import React from "react";
import FeatureCard from "../Cards/FeatureCard";
import { features } from "@/contants/FeaturesData";

const KeyFeatures: React.FC<KeyFeatureProps> = ({ title, description }) => {
  const titleParts = title.split("|");

  return (
    <section className="relative w-full bg-white py-20 lg:py-32 overflow-hidden">
      <div className="container relative mx-auto px-6">
        {/* HEADER */}
        <div className="mb-16">
          <h2 className="font-bold text-[32px] sm:text-[38px] lg:text-[45px] leading-tight text-black-primary">
            <span className="text-red-primary">{titleParts[0]}</span>{" "}
            {titleParts[1]}
          </h2>
          <p className="text-black-secondary text-base lg:text-lg mt-4 max-w-2xl opacity-70">
            {description}
          </p>
        </div>

        {/* FEATURES GRID WRAPPER */}
        <div className="relative">
          {/* THE PINK GRADIENT BAND  */}

          <div
            className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-full pointer-events-none  "
            style={{
              background:
                "linear-gradient(180deg, #FFEAEC 8.81%, rgba(228, 28, 52, 0.36) 53.61%, #FFEAEC 100%)",
              height: "50%",
              zIndex: 0,
            }}
          />

          {/* THE CARDS GRID */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-6 ">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                title={feature.title}
                description={feature.description}
                icon={feature.icon}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default KeyFeatures;
