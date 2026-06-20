import {
  Atom,
  FileCode2,
  Database,
  Sparkles,
  BookOpen,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  Atom,
  FileCode2,
  Database,
  Sparkles,
  BookOpen,
};

/** Falls back to BookOpen so an unrecognized icon_name never breaks render. */
export function resolveIcon(iconName: string): LucideIcon {
  return ICONS[iconName] ?? BookOpen;
}
