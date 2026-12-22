"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Sun, Moon, Globe } from "lucide-react";
import { useTheme } from "@/components/providers/theme-provider";
import { useLanguage } from "@/components/providers/language-provider";
import { useTranslation } from "@/lib/i18n";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { locale } = useLanguage();
  const t = useTranslation(locale);
  const isDark = theme === "dark";
  const label = isDark ? t("common.themeToLight") : t("common.themeToDark");

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      whileTap={{ scale: 0.86 }}
      whileHover={{ scale: 1.06 }}
      className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
      aria-label={label}
      title={label}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          exit={{ rotate: 90, scale: 0.4, opacity: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-center"
        >
          {isDark ? (
            <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
          ) : (
            <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
          )}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}

export function LanguageSwitcher() {
  const { locale, toggleLocale } = useLanguage();
  const t = useTranslation(locale);
  const label = t("common.languageSwitch");

  return (
    <motion.button
      type="button"
      onClick={toggleLocale}
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.04 }}
      className="flex h-9 items-center gap-1.5 rounded-md px-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
      aria-label={label}
      title={label}
    >
      <motion.span
        key={`globe-${locale}`}
        initial={{ rotate: -120, opacity: 0.4 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center"
      >
        <Globe className="h-4 w-4" aria-hidden="true" />
      </motion.span>
      <span className="relative flex h-5 w-7 items-center justify-center overflow-hidden font-mono text-xs font-medium">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={locale}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute"
          >
            {locale === "es" ? "ES" : "EN"}
          </motion.span>
        </AnimatePresence>
      </span>
    </motion.button>
  );
}
