import React, { useState } from "react";
import { ThemeContext } from "./theme-context";

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState("light");

  const themes = {
    light: {
      // backgrounds
      navbarBg: "bg-white",
      pageBg: "bg-gray-100",

      // text
      text: "text-gray-900",
      headingText: "text-gray-800",
      mutedText: "text-gray-500",

      // brand
      brandText: "text-indigo-500",
      brandTextHover: "text-indigo-600",

      brandBg: "bg-indigo-500 text-white hover:bg-indigo-600",

      btnBg: "hover:bg-indigo-600 hover:text-white",

      // buttons
      primaryBtn: "bg-gray-800 text-white hover:bg-black",
      secondaryBtn: "border border-gray-300 text-gray-800",
    },
      
    dark: {
      // backgrounds
      navbarBg: "bg-gray-900",
      pageBg: "bg-black",

      // text
      text: "text-white",
      headingText: "text-gray-100",
      mutedText: "text-gray-400",

      // brand
      brandText: "text-indigo-400",
      brandBg: "bg-indigo-400",

      // buttons
      primaryBtn: "bg-white text-black hover:bg-gray-200",
      secondaryBtn: "border border-gray-600 text-gray-200",
    },
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        styles: themes[theme],
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};