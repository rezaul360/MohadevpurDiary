import {
  Ambulance,
  Building2,
  Flame,
  GraduationCap,
  HelpCircle,
  Phone,
  Shield,
  Stethoscope,
  UserRound,
  Zap,
} from "lucide-react-native";

export const ICONS = {
  doctor: Stethoscope,
  hospital: Building2,
  ambulance: Ambulance,
  police: Shield,
  fire: Flame,
  electricity: Zap,
  education: GraduationCap,
  representative: UserRound,
  phone: Phone,
} as const;

export const DEFAULT_ICON = HelpCircle;

export type IconName = keyof typeof ICONS;
