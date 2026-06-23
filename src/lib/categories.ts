export type CategoryId =
  | "love"
  | "birthday"
  | "baby"
  | "wedding"
  | "holiday"
  | "travel";

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  desc: string;
  icon: string;
  color: string;
  bg: string;
  shadow: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "love",
    name: "Sevgi & Münasibət",
    desc: "Sevgiliyə, ildönümünə",
    icon: "💝",
    color: "#9d1b3d",
    bg: "linear-gradient(155deg,#f78fae,#d61f55)",
    shadow: "rgba(214,31,85,0.6)",
  },
  {
    id: "birthday",
    name: "Doğum & Ad Günü",
    desc: "Yaş təbriki, sürpriz",
    icon: "🎂",
    color: "#9a6f1f",
    bg: "linear-gradient(155deg,#f7c98e,#d99a3a)",
    shadow: "rgba(217,154,58,0.6)",
  },
  {
    id: "baby",
    name: "Körpə & Ailə",
    desc: "Hamiləlik, ailə bayramları",
    icon: "👶",
    color: "#3a5bb0",
    bg: "linear-gradient(155deg,#a8c5f3,#5a7ad9)",
    shadow: "rgba(90,122,217,0.6)",
  },
  {
    id: "wedding",
    name: "Toy & Nişan",
    desc: "Mərasim dəvətləri, RSVP",
    icon: "💍",
    color: "#2f8f63",
    bg: "linear-gradient(155deg,#7accb6,#3f9b78)",
    shadow: "rgba(63,155,120,0.6)",
  },
  {
    id: "holiday",
    name: "Bayram & Tədbir",
    desc: "Yeni il, iş, sürpriz",
    icon: "🎉",
    color: "#7a4fc4",
    bg: "linear-gradient(155deg,#9be0a8,#3f9b78)",
    shadow: "rgba(63,155,120,0.6)",
  },
  {
    id: "travel",
    name: "Travel",
    desc: "Səyahət, macəra",
    icon: "✈️",
    color: "#2f8f63",
    bg: "linear-gradient(155deg,#7acccc,#3f8f9b)",
    shadow: "rgba(63,143,155,0.6)",
  },
];

export function getCategoryById(id: string): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.id === id);
}
