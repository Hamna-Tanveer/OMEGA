import React from "react";
import Image from "next/image";
import { AboutProps } from "@/types/AboutProps";

const About: React.FC<AboutProps> = ({
  title = "Empowering|Your Digital Future",
  description = "Empowering individuals to securely control their digital assets. At Omega Wallet, we aim to make cryptocurrency management simple, secure, and accessible for everyone. By combining expertise in cryptography, hardware security, and user experience, we create innovative wallet solutions that empower users to confidently control their digital assets.",
}) => {
  const titleParts = title.split("|");

  return (
    <section className="relative w-full bg-red-tertiary min-h-153.5 flex items-center overflow-hidden">
      {/* MAIN CONTAINER */}
      <div className="container mx-auto px-6 lg:px-12 xl:px-16 py-16 lg:py-20">
        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* LEFT SIDE – OVERLAPPING PHONES */}
          <div
            className="relative w-full h-130 lg:h-136 order-2 lg:order-1 rounded-2xl mx-auto"
            style={{
              background:
                "radial-gradient(ellipse at 40% 20%, #7D2F3A 0%, #5C232E 35%, #3D1117 75%, #2A0C13 100%)",
            }}
          >
            <Image
              src="/images/about-phones.svg"
              alt="Omega Wallet Token List"
              className="object-contain z-50 absolute  left-1/2 -translate-x-1/2  bottom-0 "
              width={515}
              height={643}
            />
          </div>

          {/*RIGHT SIDE  TEXT */}
          <div className="text-center lg:text-left space-y-6 order-1 lg:order-2">
            {/* TITLE */}
            <h2 className="font-semibold text-3xl sm:text-4xl lg:text-[45px] leading-tight lg:leading-15">
              <span className="text-red-primary">{titleParts[0]}</span>{" "}
              <span className="text-black-primary">{titleParts[1]}</span>
            </h2>

            {/* DESCRIPTION */}
            <p className="text-black-secondary text-base sm:text-lg lg:text-lg leading-relaxed lg:leading-7.5 max-w-xl lg:max-w-none mx-auto lg:mx-0">
              {description}
            </p>
          </div>
        </div>
      </div>

      {/* DECORATIVE SVG SHAPES */}
      <div className="absolute -right-20 lg:-right-10 top-10 hidden lg:block opacity-40 pointer-events-none">
        <svg
          width="447"
          height="428"
          viewBox="0 0 447 428"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-87.5 h-87.5 xl:w-111.75 xl:h-107"
        >
          <mask
            id="mask0_6_266"
            style={{ maskType: "alpha" }}
            maskUnits="userSpaceOnUse"
            x="38"
            y="-32"
            width="418"
            height="429"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M196.771 373.75C224.879 384.059 254.912 365.417 284.805 367.071C334.833 369.84 390.584 416.006 431.246 386.729C468.348 360.014 455.767 296.662 443.919 252.505C433.762 214.653 397.365 191.853 371.14 162.729C354.833 144.619 330.498 134.88 318.77 113.518C298.809 77.1622 311.595 24.6927 280.367 -2.60111C249.61 -29.4835 198.965 -40.5887 161.769 -23.7028C123.938 -6.52876 120.217 45.8244 97.3233 80.4948C78.4953 109.009 37.0207 128.398 38.8034 162.52C40.7021 198.864 86.1645 215.69 105.981 246.215C119.446 266.957 121.875 292.43 136.217 312.576C153.145 336.356 169.367 363.7 196.771 373.75Z"
              fill="#C4C4C4"
            />
          </mask>
          <g mask="url(#mask0_6_266)">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M229.512 352.937C257.624 363.246 287.658 344.61 317.555 346.266C367.59 349.039 423.351 395.199 464.015 365.931C501.12 339.226 488.532 275.887 476.678 231.739C466.517 193.895 430.114 171.097 403.884 141.978C387.574 123.87 363.235 114.131 351.504 92.7732C331.538 56.4243 344.321 3.96776 313.087 -23.3224C282.324 -50.2012 231.672 -61.3078 194.473 -44.4288C156.639 -27.2617 152.922 25.0793 130.028 59.7399C111.2 88.2457 69.7225 107.627 71.5081 141.742C73.41 178.078 118.879 194.903 138.7 225.423C152.169 246.162 154.6 271.629 168.945 291.772C185.877 315.547 202.103 342.886 229.512 352.937Z"
              stroke="#E41C34"
              strokeOpacity="0.05"
              strokeWidth="5.36256"
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M273.925 299.656C298.398 308.63 324.543 292.408 350.569 293.85C394.126 296.264 442.668 336.446 478.067 310.97C510.367 287.724 499.408 232.588 489.089 194.158C480.243 161.216 448.553 141.371 425.719 116.022C411.52 100.26 390.332 91.782 380.119 73.1902C362.738 41.549 373.866 -4.11315 346.676 -27.869C319.895 -51.2667 275.802 -60.9354 243.419 -46.243C210.484 -31.2998 207.248 14.2619 187.319 44.433C170.929 69.2464 134.822 86.1171 136.377 115.813C138.033 147.443 177.615 162.09 194.87 188.657C206.595 206.71 208.712 228.878 221.2 246.412C235.94 267.108 250.066 290.907 273.925 299.656Z"
              stroke="#E41C34"
              strokeOpacity="0.05"
              strokeWidth="5.36256"
            />
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M326.441 257.524C348.182 265.504 371.421 251.047 394.546 252.32C433.247 254.449 476.361 290.209 507.827 267.506C536.538 246.791 526.825 197.699 517.673 163.482C509.828 134.151 481.679 116.493 461.401 93.9314C448.792 79.9017 429.969 72.3617 420.903 55.8105C405.473 27.6422 415.381 -13.0246 391.232 -34.1666C367.446 -54.9899 328.271 -63.5799 299.491 -50.4818C270.219 -37.1601 267.324 3.41358 249.602 30.2897C235.028 52.3932 202.937 67.4327 204.305 93.8763C205.762 122.041 240.926 135.066 256.247 158.716C266.657 174.787 268.528 194.527 279.616 210.135C292.704 228.558 305.244 249.744 326.441 257.524Z"
              stroke="#E41C34"
              strokeOpacity="0.05"
              strokeWidth="5.36256"
            />
          </g>
        </svg>
      </div>
    </section>
  );
};

export default About;
