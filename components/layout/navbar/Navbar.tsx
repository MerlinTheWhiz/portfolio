"use client";

import { Link } from "@/i18n/navigation";
import Image from "next/image";
import logo from "../../../public/logo.png";
import { Home, FolderGit2 } from "lucide-react";
import { LuGithub, LuLinkedin, LuDownload } from "react-icons/lu";
import { BsTwitterX } from "react-icons/bs";
import MobileMenu from "./MobileMenu";
import TabletMenu from "./TabletMenu";
import ThemeToggle from "../../ui/ThemeToggle";
import ThemeToggleSlider from "../../ui/ThemeToggleSlider";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

const Navbar = () => {
  const t = useTranslations("navbar");
  return (
    <nav className="">
      <motion.div
        className="fixed z-50 top-2 sm:top-6 left-0 right-0 flex mx-6 sm:mx-auto dark:border dark:border-border-default shadow-lg shadow-black/10 rounded-full sm:w-fit bg-transparent backdrop-blur-md"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <div className="flex justify-between w-full sm:w-fit px-2 md:px-5 py-1 md:py-2 gap-10 sm:gap-4 items-center sm:justify-center">
          <Link
            href="/"
            className="bg-accent-primary/15 shrink-0 rounded-full flex items-center justify-center md:hover:scale-105 transition-all duration-300"
            title={t("home")}
          >
            <Image
              src={logo}
              width={45}
              height={45}
              alt="Avatar"
              className="p-1"
            />
          </Link>
          

          {/* Mobile Navigation Links */}
          {/* <span className="flex sm:hidden border-l h-6 border-gray-400/80"></span> */}
          <div className="flex sm:hidden w-full max-w-xs justify-between items-center text-gray-500 font-medium">
            
            <Link
              href="/"
              className="p-1.5 flex items-center justify-center rounded-full transition-all duration-300 ease-in-out hover:text-text-primary hover:bg-gray-200 dark:hover:bg-white/10"
              title={t("home")}
            >
              {" "}
              <Home className="w-5 h-5" />
            </Link>
            <Link
              href="/projects"
              className="p-1.5 flex items-center justify-center rounded-full transition-all duration-300 ease-in-out hover:text-text-primary hover:bg-gray-200 dark:hover:bg-white/10"
              title={t("projects")}
            >
              {" "}
              <FolderGit2 className="w-5 h-5" />
            </Link>
            <div
              className="flex items-center justify-center rounded-full hover:cursor-pointer transition-colors duration 300"
              title={t("theme")}
            >
              <ThemeToggle />
            </div>
          </div>
          {/* <span className="flex sm:hidden border-l h-6 border-gray-400/80"></span> */}
          <MobileMenu />

          {/* Desktop Navigation Links */}
          <div className="hidden sm:flex gap-6 items-center justify-center text-gray-600 font-medium">
            <span className="hidden sm:block border-l h-6 border-gray-400/80"></span>
            <Link
              href="/"
              className="p-1.5 mr-1 flex items-center justify-center rounded-full transition-all duration-300 ease-in-out hover:text-text-primary hover:bg-gray-200 dark:hover:bg-white/10"
              title={t("home")}
            >
              {" "}
              <Home className="w-5 h-5" />
            </Link>
            <a
              href="https://github.com/MerlinTheWhiz"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform duration-200 ease-in-out hover:-translate-y-0.5 hover:text-text-primary"
              title={t("github")}
            >
              {" "}
              <LuGithub className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/michaelanokamcodes/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform p-1.5 duration-200 ease-in-out hover:-translate-y-0.5 hover:text-text-primary"
              title={t("linkedin")}
            >
              {" "}
              <LuLinkedin className="w-5 h-5" />
            </a>
            <a
              href="https://x.com/madebymichael_"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform duration-200 ease-in-out hover:-translate-y-0.5 hover:text-text-primary"
              title={t("twitter")}
            >
              {" "}
              <BsTwitterX className="w-5 h-5" />
            </a>
            <Link
              href="/projects"
              className="p-1.5 flex items-center justify-center rounded-full transition-all duration-300 ease-in-out hover:text-text-primary hover:bg-gray-200 dark:hover:bg-white/10"
              title={t("projects")}
            >
              {" "}
              <FolderGit2 className="w-5 h-5" />
            </Link>
            <span className="hidden sm:block border-l h-6 border-gray-400/80"></span>
          </div>
          <div className="hidden sm:flex rounded-full text-white font-semibold bg-accent-primary hover:bg-accent-hover text-sm px-4 py-2 md:hover:scale-102 transition-all duration-300">
            <a href="/resume.pdf" download>
              <LuDownload className="w-4 h-4 inline-block mr-2 animate-bounce" />
              {t("resume")}
            </a>
          </div>
        </div>
      </motion.div>

      {/* Tablet Right Rail */}
      <div className="hidden sm:flex lg:hidden fixed right-6 z-50 items-center" style={{ top: '29px' }}>
        <TabletMenu />
      </div>

      {/* Desktop Right Rail */}
      <div className="hidden lg:flex fixed right-6 z-50 items-center gap-4" style={{ top: '29px' }}>
        <LanguageSwitcher variant="desktop" />
        <ThemeToggleSlider />
      </div>
    </nav>
  );
};

export default Navbar;
