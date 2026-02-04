"use client";

import { Languages } from "@/contants/lang";
import { Types } from "@/types/nav";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

// Links Array
const links: Types[] = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about-us" },
  { name: "Seed Pharse Guide", href: "/seed-Phrase-Guide" },
  { name: "Contact Us", href: "/contact-us" },
];

const Navbar = () => {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  //Language DropDown Component

  const LanguageDropdown = () => {
    const [toggle, setToggle] = useState<boolean>(false);
    const [selected, setSelected] = useState("English");

    return (
      <div className="relative">
        <button className="flex items-center gap-2.5 w-auto h-10.75 py-1.75 px-3 border border-gray-300 rounded-lg ">
          <div className="flex items-center w-19.75 h-5.25 gap-5px">
            <Image
              src={
                Languages?.find((lang) => lang.name === selected)?.flag ||
                "/images/flags/eng.png"
              }
              alt={selected}
              width={21}
              height={21}
            />
            <span className="text-[14px] font-bold text-black-tertiary">
              {selected}
            </span>
          </div>
          <Image
            src={"/images/direction-down.png"}
            alt="loading"
            width={20}
            height={20}
            onClick={() => setToggle(!toggle)}
          />
        </button>

        {/*Drop Down Menu */}
        {toggle && (
          <div className="absolute mt-2 bg-white border border-gray-300 rounded-lg w-33.25 z-10 shadow-lg">
            {Languages.map((lang) => {
              return (
                <>
                  <div
                    key={lang.name}
                    onClick={() => setSelected(lang.name)}
                    className="flex items-center gap-1.5 py-1.75 px-3 hover:bg-gray-100 cursor-pointer"
                  >
                    <Image
                      src={lang.flag}
                      alt={lang.name}
                      width={20}
                      height={20}
                    />
                    <span className="text-[14px] font-normal text-black-tertiary">
                      {lang.name}
                    </span>
                  </div>
                </>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <nav className=" bg-white rounded-lg  container mx-auto h-20 px-6.75 mt-12 flex items-center justify-between  ">
      {/*Logo */}

      <Image
        src="/images/Logo.png"
        alt="loading..."
        width={145}
        height={46}
        className="shrink-0"
      />

      {/*Desktop Links */}
      <div className="hidden lg:flex items-center justify-center gap-6">
        {links?.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.name}
              href={link?.href}
              className={`flex h-7.75 items-center justify-center whitespace-nowrap  pt-1.25 pb-1.25 pr-2.5 pl-2.5  ${isActive ? "font-semibold text-red-primary border-b" : "text-black-primary"} text-leading-[100%] tracking-[0]`}
            >
              {link.name}
            </Link>
          );
        })}
      </div>

      {/*Desktop Drop Down*/}
      <div className="hidden lg:flex  items-center gap-3 shrink-0">
        <LanguageDropdown />

        {/*Desktop Button */}
        <button className="w-41.75 h-10.75 rounded-lg bg-red-primary font-medium text-white">
          Download App
        </button>
      </div>

      {/*Mobile Responsiveness */}

      <div className="relative lg:hidden">
        {/* Mobile menu button */}
        <button
          className="lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <Image
            src="/images/Navbars.png" // 3 bars icon
            alt="menu"
            width={24}
            height={24}
            onClick={() => setMobileOpen(!mobileOpen)}
          />
        </button>

        {/* Mobile Menu*/}
        {mobileOpen && (
          <div className="absolute right-0 top-full mt-3 w-64 bg-white rounded-lg shadow-lg p-4 z-50">
            {/* Mobile Links */}
            <div className="flex flex-col items-center gap-2">
              {links.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block py-2   ${isActive ? "text-red-primary font-semibold border-b" : "text-black-primary"}`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/*Drop Down*/}
            <div className=" flex flex-col  items-center gap-3 my-3">
              <LanguageDropdown />

              {/* Button */}
              <button className="px-5 py-2.5 rounded-lg bg-red-primary font-medium text-white whitespace-nowrap ">
                Download App
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
