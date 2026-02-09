import React from "react";
import Image from "next/image";
import { LuArrowDownToLine, LuRocket } from "react-icons/lu";
import { HeroProps } from "@/types/heroProps";
import Curve from "./Curve";

const Hero: React.FC<HeroProps> = ({
  title = "Your Secure Gateway to Crypto Management — Learn, Explore & Experience the Omega Soft Wallet.",
  subtitle = "Experience next-generation protection, instant transactions, and total ownership of your digital assets — all in one intelligent software wallet.",
  primaryButtonText = "Download App",
  secondaryButtonText = "Explore Features",
  trustedPartners = "2943",
  activeUsers = "1M+",
}) => {
  return (
    <section className=" relative  overflow-hidden">
      {/* CONTENT */}
      <div className=" container mx-auto pt-24 pb-50 flex flex-col-reverse lg:flex-row items-start gap-16 w-full">
        {/* LEFT */}
        <div className=" space-y-8">
          <h1 className="font-bold text-[32px] sm:text-[38px] lg:text-[45px] leading-tight lg:leading-13.75 text-black-primary">
            {title.split("Crypto Management")[0]}
            <span className="text-red-primary">Crypto Management</span>
            {title.split("Crypto Management")[1]}
          </h1>

          <p className="text-black-secondary text-[16px] lg:text-lg leading-[150%] ">
            {subtitle}
          </p>

          {/*Stats */}
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <span className="font-bold text-[42px]">{trustedPartners}</span>
              <p className="text-sm opacity-70">Trusted Partners</p>
            </div>

            {/*Divider */}
            <div className="w-px h-8 bg-black/30" />

            <div className="flex items-center gap-2">
              <span className="font-bold text-[42px]">{activeUsers}</span>
              <p className="text-sm opacity-70">Active Users</p>
            </div>
          </div>

          {/*Buttons */}

          <div className="flex gap-4 flex-wrap">
            <button className="flex items-center gap-2 bg-red-primary text-white px-6 py-3 rounded-lg font-semibold">
              <LuArrowDownToLine />
              {primaryButtonText}
            </button>

            <button className="flex items-center gap-2 border px-6 py-3 rounded-lg font-semibold">
              <LuRocket />
              {secondaryButtonText}
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <Image
          src="/images/Frame 1618868338.svg"
          alt="Omega Soft Wallet"
          //   fill
          //   className="object-contain"
          //   priority
          width={580}
          height={543}
        />
      </div>

      {/*CURVE*/}
      <Curve height="96px" bottomColor="#ffffff" />
    </section>
  );
};

export default Hero;
