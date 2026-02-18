/**
 * App header component.
 * Shows app name/branding and dark mode toggle.
 * Sticky at the top of the screen.
 */

import { Sun, Moon, Monitor, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { useDarkMode } from "../../hooks/useDarkMode";
import { useLocation } from "../../context/LocationContext";

export function Header() {
  const { theme, toggleTheme } = useDarkMode();
  const { selectedLocation, clearSelectedLocation } = useLocation();

  const ThemeIcon = theme === "dark" ? Moon : theme === "light" ? Sun : Monitor;
  const themeLabel =
    theme === "dark" ? "Switch to system theme" : theme === "light" ? "Switch to dark mode" : "Switch to light mode";

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 shadow-sm transition-colors duration-300">
      <div className="flex items-center justify-between px-4 h-14">
        {/* Logo / App name */}
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">
            per<span className="text-rose-500">diem</span>
          </span>
        </div>

        {/* Selected location display */}
        {selectedLocation && (
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={clearSelectedLocation}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-xs text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors max-w-[140px]"
            aria-label={`Change location: ${selectedLocation.name}`}
            title="Tap to change location"
          >
            <MapPin className="h-3 w-3 flex-shrink-0 text-rose-500" aria-hidden="true" />
            <span className="truncate font-medium">{selectedLocation.name}</span>
          </motion.button>
        )}

        {/* Dark mode toggle */}
        <motion.button
          whileTap={{ scale: 0.9, rotate: 15 }}
          onClick={toggleTheme}
          className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-1 dark:focus:ring-offset-gray-900"
          aria-label={themeLabel}
          title={themeLabel}
        >
          <ThemeIcon className="h-5 w-5" aria-hidden="true" />
        </motion.button>
      </div>
    </header>
  );
}
