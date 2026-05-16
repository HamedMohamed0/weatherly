import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
export function ModeToggle() {
  const { theme, setTheme } = useTheme();
  const { t } = useTranslation();
  return (
    <Button className={"cursor-pointer"}
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      {t("Toggle Theme")}
    </Button>
  );
}
