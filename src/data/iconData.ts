import type { FC, SVGProps } from "react";

import AlertCircle from "../assets/icons/alert-circle.svg?react";
import ArrowDown from "../assets/icons/arrow-down.svg?react";
import ArrowLeft from "../assets/icons/arrow-left.svg?react";
import ArrowRight from "../assets/icons/arrow-right.svg?react";
import Bed from "../assets/icons/bed.svg?react";
import Calendar from "../assets/icons/calendar.svg?react";
import CheckCircle from "../assets/icons/check-circle.svg?react";
import CheckSquare from "../assets/icons/check-square.svg?react";
import Check from "../assets/icons/check.svg?react";
import ChevronDown from "../assets/icons/chevron-down.svg?react";
import ChevronLeft from "../assets/icons/chevron-left.svg?react";
import ChevronRight from "../assets/icons/chevron-right.svg?react";
import ChevronUp from "../assets/icons/chevron-up.svg?react";
import ContractLine from "../assets/icons/contract-line.svg?react";
import CreditCard from "../assets/icons/credit-card.svg?react";
import Close from "../assets/icons/close.svg?react";
import CloseCircle from "../assets/icons/close-circle.svg?react";
import Download from "../assets/icons/download.svg?react";
import EditSquare from "../assets/icons/edit-square.svg?react";
import Edit from "../assets/icons/edit.svg?react";
import ExternalLink from "../assets/icons/external-link.svg?react";
import EyeOff from "../assets/icons/eye-off.svg?react";
import Eye from "../assets/icons/eye.svg?react";
import Filter from "../assets/icons/filter.svg?react";
import Heart from "../assets/icons/heart.svg?react";
import Home from "../assets/icons/home.svg?react";
import HomeLogo from "../assets/icons/home-logo.svg?react";
import Info from "../assets/icons/info.svg?react";
import Logout from "../assets/icons/logout.svg?react";
import MapPin from "../assets/icons/map-pin.svg?react";
import Menu from "../assets/icons/menu.svg?react";
import Message from "../assets/icons/message.svg?react";
import Plus from "../assets/icons/plus.svg?react";
import Recent from "../assets/icons/recent.svg?react";
import Ruler from "../assets/icons/ruler.svg?react";
import Search from "../assets/icons/search.svg?react";
import Settings from "../assets/icons/settings.svg?react";
import Share2 from "../assets/icons/share-2.svg?react";
import Shower from "../assets/icons/shower.svg?react";
import Store from "../assets/icons/store.svg?react";
import Upload from "../assets/icons/upload.svg?react";
import User from "../assets/icons/user.svg?react";
import Trash from "../assets/icons/trash.svg?react";
import WhatsApp from "../assets/icons/whatsapp.svg?react"
import Zap from "../assets/icons/zap.svg?react";

type IconType = FC<SVGProps<SVGSVGElement>>;

export interface IconDefinition {
  svg: IconType;
  renderType: "fill" | "stroke";
}

export const ICON_DATA = {
  alertCircle: {
    svg: AlertCircle,
    renderType: "stroke",
  },
  arrowLeft: {
    svg: ArrowLeft,
    renderType: "stroke",
  },
  arrowRight: {
    svg: ArrowRight,
    renderType: "stroke",
  },
  ArrowDown: {
    svg: ArrowDown,
     renderType: "stroke",
  },
  bed: {
    svg: Bed,
    renderType: "stroke",
  },
  calendar: {
    svg: Calendar,
    renderType: "stroke",
  },
  checkCircle: {
    svg: CheckCircle,
    renderType: "stroke",
  },
  checkSquare: {
    svg: CheckSquare,
    renderType: "stroke",
  },
  check: {
    svg: Check,
    renderType: "stroke",
  },
  chevronDown: {
    svg: ChevronDown,
    renderType: "stroke",
  },
  chevronLeft: {
    svg: ChevronLeft,
    renderType: "stroke",
  },
  chevronRight: {
    svg: ChevronRight,
    renderType: "stroke",
  },
  chevronUp: {
    svg: ChevronUp,
    renderType: "stroke",
  },
  close: {
    svg: Close,
    renderType: "stroke",
  },
  CloseCircle: {
    svg: CloseCircle,
    renderType: "stroke",
  },
  contractLine: {
    svg: ContractLine,
    renderType: "fill"
  },
  creditCard: {
    svg: CreditCard,
    renderType: "stroke"
  },
  download: {
    svg: Download,
    renderType: "stroke"
  },
  editSquare: {
    svg: EditSquare,
    renderType: "stroke",
  },
  edit: {
    svg: Edit,
    renderType: "stroke",
  },
  externalLink: {
    svg: ExternalLink,
    renderType: "stroke",
  },
  eyeOff: {
    svg: EyeOff,
    renderType: "stroke",
  },
  eye: {
    svg: Eye,
    renderType: "stroke",
  },
  filter: {
    svg: Filter,
    renderType: "stroke",
  },
  heart: {
    svg: Heart,
    renderType: "stroke",
  },
  home: {
    svg: Home,
    renderType: "stroke",
  },
  homeLogo: {
    svg: HomeLogo,
    renderType: "stroke",
  },
  info: {
    svg: Info,
    renderType: "stroke",
  },
  logout: {
    svg: Logout,
    renderType: "fill",
  },
  mapPin: {
    svg: MapPin,
    renderType: "stroke",
  },
  menu: {
    svg: Menu,
    renderType: "stroke",
  },
  message: {
    svg: Message,
    renderType: "stroke",
  },
  plus: {
    svg: Plus,
    renderType: "stroke",
  },
  recent: {
    svg: Recent,
    renderType: "fill"
  },
  ruler: {
    svg: Ruler,
    renderType: "fill",
  },
  search: {
    svg: Search,
    renderType: "stroke",
  },
  settings: {
    svg: Settings,
    renderType: "stroke",
  },
  share2: {
    svg: Share2,
    renderType: "stroke",
  },
  shower: {
    svg: Shower,
    renderType: "fill",
  },
  store: {
    svg: Store,
    renderType: "fill",
  },
  trash: {
    svg: Trash,
    renderType: "stroke",
  },
  upload: {
    svg: Upload,
    renderType: "stroke",
  },
  user: {
    svg: User,
    renderType: "stroke",
  },
  whatsApp: {
    svg: WhatsApp,
    renderType: "fill",
  },
  zap: {
    svg: Zap,
    renderType: "fill",
  },
} satisfies Record<string, IconDefinition>;
