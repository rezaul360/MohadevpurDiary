import { IconName } from "../../src/constants/icons";

export interface Category {
  id: string;
  title: string;
  icon: IconName;
  bgColor: string;
  iconColor: string;
  order: number;
  isActive: boolean;
}
