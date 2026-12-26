import { createIcon } from "./icon";

/*
 * Optical corrections are baked into the geometry:
 * - chevrons sit 0.5 toward the way they point (bbox centre 12.5 / 11.5),
 * - play sits right so its centroid, not its box, is centred,
 * - plus and minus centre on y 11.5 (cap height of the label beside them), not 12,
 * - heart and map-pin sit 0.5 high because their mass is at the top.
 * Directional icons get rtl:-scale-x-100 so they flip for Farsi.
 */
const mirror = "rtl:-scale-x-100";
const dot = (cx: number, cy: number, r = 1.15) => <circle cx={cx} cy={cy} r={r} fill="currentColor" stroke="none" />;

export const CartIcon = createIcon("Cart", (
  <>
    <path d="M3 4h2.2l2.1 10.2a1.5 1.5 0 0 0 1.47 1.2h8.36a1.5 1.5 0 0 0 1.46-1.13L20.5 8H6.1" />
    <circle cx="9.5" cy="19.25" r="1.25" />
    <circle cx="17" cy="19.25" r="1.25" />
  </>
));
export const BagIcon = createIcon("Bag", (
  <>
    <path d="M5.5 8h13l-.86 11.1a2 2 0 0 1-2 1.9H8.36a2 2 0 0 1-2-1.9z" />
    <path d="M9 10.5V7a3 3 0 0 1 6 0v3.5" />
  </>
));
export const SearchIcon = createIcon("Search", (
  <>
    <circle cx="10.5" cy="10.5" r="6.25" />
    <path d="M15.25 15.25 20 20" />
  </>
));
export const UserIcon = createIcon("User", (
  <>
    <circle cx="12" cy="8" r="3.75" />
    <path d="M4.75 20c.9-3.6 3.8-5.75 7.25-5.75s6.35 2.15 7.25 5.75" />
  </>
));
export const HeartIcon = createIcon("Heart", (
  <path d="M12 19.5s-7.5-4.6-7.5-10.1A4.15 4.15 0 0 1 12 7.1a4.15 4.15 0 0 1 7.5 2.3c0 5.5-7.5 10.1-7.5 10.1z" />
));
export const MenuIcon = createIcon("Menu", <path d="M4 6.5h16M4 12h16M4 17.5h16" />);
export const CloseIcon = createIcon("Close", <path d="M6 6l12 12M18 6 6 18" />);

export const ChevronLeftIcon = createIcon("ChevronLeft", <path d="M14.5 6l-6 6 6 6" />, mirror);
export const ChevronRightIcon = createIcon("ChevronRight", <path d="M9.5 6l6 6-6 6" />, mirror);
export const ChevronDownIcon = createIcon("ChevronDown", <path d="M6 9.5l6 6 6-6" />);
export const ChevronUpIcon = createIcon("ChevronUp", <path d="M6 14.5l6-6 6 6" />);
export const ArrowLeftIcon = createIcon("ArrowLeft", <path d="M19 12H5M10.5 6.5 5 12l5.5 5.5" />, mirror);
export const ArrowRightIcon = createIcon("ArrowRight", <path d="M5 12h14M13.5 6.5 19 12l-5.5 5.5" />, mirror);

export const PlusIcon = createIcon("Plus", <path d="M12 5.5v12M6 11.5h12" />);
export const MinusIcon = createIcon("Minus", <path d="M6 11.5h12" />);
export const CheckIcon = createIcon("Check", <path d="M5 12.5l4.5 4.5L19 7.5" />);
export const PlayIcon = createIcon("Play", <path d="M9 5.75 18.75 12 9 18.25z" />);

export const TrashIcon = createIcon("Trash", (
  <path d="M4.5 7h15M9.5 7V5.25c0-.69.56-1.25 1.25-1.25h2.5c.69 0 1.25.56 1.25 1.25V7M6.5 7l.8 11.63a2 2 0 0 0 2 1.87h5.4a2 2 0 0 0 2-1.87L17.5 7M10 11v5.5M14 11v5.5" />
));
export const EditIcon = createIcon("Edit", (
  <path d="M4.5 19.5l.75-3.75L15.6 5.4a1.9 1.9 0 0 1 2.7 0l.3.3a1.9 1.9 0 0 1 0 2.7L8.25 18.75zM13.75 7.25l3 3" />
));
export const ImageIcon = createIcon("Image", (
  <>
    <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
    <circle cx="9" cy="9.75" r="1.75" />
    <path d="M20.5 15.5l-4.6-4.6a1.5 1.5 0 0 0-2.12 0L5 19.5" />
  </>
));
export const UploadIcon = createIcon("Upload", <path d="M12 15.5V4.5M7.5 9 12 4.5 16.5 9M4.5 15v2.5a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V15" />);
export const DragHandleIcon = createIcon("DragHandle", (
  <>
    {dot(9, 6)}
    {dot(15, 6)}
    {dot(9, 12)}
    {dot(15, 12)}
    {dot(9, 18)}
    {dot(15, 18)}
  </>
));

export const HomeIcon = createIcon("Home", (
  <path d="M4 10.75 12 4l8 6.75V19a1.5 1.5 0 0 1-1.5 1.5H15V15H9v5.5H5.5A1.5 1.5 0 0 1 4 19z" />
));
export const BoxIcon = createIcon("Box", <path d="M4 7.75 12 3.75l8 4v8.5l-8 4-8-4zM4 7.75l8 4 8-4M12 11.75v8.5" />);
export const GridIcon = createIcon("Grid", (
  <>
    <rect x="4" y="4" width="7" height="7" rx="2" />
    <rect x="13" y="4" width="7" height="7" rx="2" />
    <rect x="4" y="13" width="7" height="7" rx="2" />
    <rect x="13" y="13" width="7" height="7" rx="2" />
  </>
));
export const ReceiptIcon = createIcon("Receipt", <path d="M6 3.5h12v17l-3-2-3 2-3-2-3 2zM9.5 8.5h5M9.5 12h5" />);
export const SettingsIcon = createIcon("Settings", (
  <>
    <path d="M18.59 9.96l2.23.25v3.58l-2.23.25-.49 1.18 1.4 1.75-2.53 2.53-1.75-1.4-1.18.49-.25 2.23h-3.58l-.25-2.23-1.18-.49-1.75 1.4-2.53-2.53 1.4-1.75-.49-1.18-2.23-.25v-3.58l2.23-.25.49-1.18-1.4-1.75L7.03 4.5l1.75 1.4 1.18-.49.25-2.23h3.58l.25 2.23 1.18.49 1.75-1.4 2.53 2.53-1.4 1.75z" />
    <circle cx="12" cy="12" r="2.75" />
  </>
));
export const TruckIcon = createIcon("Truck", (
  <>
    <path d="M5.25 17H4.5a1 1 0 0 1-1-1V6.5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1V17M13.5 9h3.7l3.3 3.7V16a1 1 0 0 1-1 1h-.75M8.75 17h6.5" />
    <circle cx="7" cy="17" r="1.75" />
    <circle cx="17" cy="17" r="1.75" />
  </>
), mirror);
export const GlobeIcon = createIcon("Globe", (
  <>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M3.5 12h17M12 3.5c2.3 2.3 3.5 5.2 3.5 8.5s-1.2 6.2-3.5 8.5c-2.3-2.3-3.5-5.2-3.5-8.5s1.2-6.2 3.5-8.5z" />
  </>
));
export const LogoutIcon = createIcon("Logout", (
  <path d="M10 4.5H6.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2H10M14.5 8l4 4-4 4M18.5 12h-9" />
), mirror);
export const EyeIcon = createIcon("Eye", (
  <>
    <path d="M2.75 12S6 5.75 12 5.75 21.25 12 21.25 12 18 18.25 12 18.25 2.75 12 2.75 12z" />
    <circle cx="12" cy="12" r="3" />
  </>
));
export const EyeOffIcon = createIcon("EyeOff", (
  <path d="M10.6 5.9c.45-.1.92-.15 1.4-.15 6 0 9.25 6.25 9.25 6.25a16 16 0 0 1-2.3 3.1M6.6 7.6C4 9.3 2.75 12 2.75 12S6 18.25 12 18.25c1.55 0 2.97-.42 4.2-1.1M9.88 9.88a3 3 0 0 0 4.24 4.24M4 4l16 16" />
));
export const InfoIcon = createIcon("Info", (
  <>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 11v5.25" />
    {dot(12, 7.9)}
  </>
));
export const AlertIcon = createIcon("Alert", (
  <>
    <path d="M10.27 4.75a2 2 0 0 1 3.46 0l7 12.25A2 2 0 0 1 19 20H5a2 2 0 0 1-1.73-3z" />
    <path d="M12 9.5v4.25" />
    {dot(12, 16.6)}
  </>
));
export const StarIcon = createIcon("Star", (
  <path d="M12 3.85l2.29 5.59 6.03.46-4.61 3.91 1.43 5.87L12 16.5l-5.14 3.18 1.43-5.87L3.68 9.9l6.03-.46z" />
));
export const FilterIcon = createIcon("Filter", <path d="M4 5.5h16l-6.25 7.25v5.75l-3.5 1.75v-7.5z" />);
export const SortIcon = createIcon("Sort", <path d="M7.5 4.5v15M4 16l3.5 3.5L11 16M16.5 19.5v-15M13 8l3.5-3.5L20 8" />);
export const UndoIcon = createIcon("Undo", <path d="M9 14.5 4.5 10 9 5.5M4.5 10h10a5 5 0 0 1 0 10H11" />, mirror);
export const PhoneIcon = createIcon("Phone", (
  <path d="M8.2 3.75H5.75A1.75 1.75 0 0 0 4 5.65 16.3 16.3 0 0 0 18.35 20a1.75 1.75 0 0 0 1.9-1.74V15.8a1 1 0 0 0-.74-.97l-3.15-.85a1 1 0 0 0-.98.27l-1.46 1.5a12.5 12.5 0 0 1-5.6-5.6l1.5-1.45a1 1 0 0 0 .27-.98l-.85-3.15a1 1 0 0 0-.94-.82z" />
));
export const WhatsAppIcon = createIcon("WhatsApp", (
  <>
    <path d="M3.75 20.25 5 16.1a8.5 8.5 0 1 1 3.1 3.05z" />
    <path d="M9.1 8.4c.3-.3.9-.3 1.1.1l.8 1.8-.8 1a6 6 0 0 0 2.7 2.6l.9-.9 1.8.9c.2 1-.7 1.8-1.7 1.8-3 0-6.1-3.2-6.1-5.9 0-.5.3-1 .7-1.4z" strokeWidth={1.5} />
  </>
));
export const MailIcon = createIcon("Mail", (
  <>
    <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
    <path d="M4 7.5l8 6 8-6" />
  </>
));
export const MapPinIcon = createIcon("MapPin", (
  <>
    <path d="M12 20.5s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" />
    <circle cx="12" cy="9.5" r="2.4" />
  </>
));
export const ShieldCheckIcon = createIcon("ShieldCheck", (
  <path d="M12 3.5 19 6v5.5c0 4.4-3 7.7-7 9-4-1.3-7-4.6-7-9V6zM8.75 12.25l2.25 2.25 4.25-4.5" />
));
export const CreditCardIcon = createIcon("CreditCard", (
  <>
    <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
    <path d="M3 10h18M7 15h3" />
  </>
));

export const WheelIcon = createIcon("Wheel", (
  <>
    <circle cx="12" cy="13" r="8.25" />
    {/* three filled wedges out of six, so it reads as a prize wheel and not a ship's wheel */}
    <path d="M12 13V4.75a8.25 8.25 0 0 1 7.14 4.13zM12 13l7.14 4.12A8.25 8.25 0 0 1 12 21.25zM12 13l-7.14 4.12a8.25 8.25 0 0 1 0-8.24z" fill="currentColor" strokeWidth={1} />
    <path d="M9.5 1.75h5L12 6z" fill="currentColor" strokeWidth={1.5} />
  </>
));
