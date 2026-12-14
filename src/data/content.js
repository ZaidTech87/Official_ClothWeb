import {
  Camera,
  Search,
  MessageCircle,
  Phone,
  ShieldCheck,
  Bot,
  UserPlus,
  Handshake,
  Shirt,
} from "lucide-react";

export const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "App preview", href: "#preview" },
  { label: "Reviews", href: "#reviews" },
];
export const categories = [
  "🧣 Gamcha (Cotton Towel)",
  "👘 Lungi",
  "🥻 Dhoti",
  "🧵 Stoles",
  "🧕 Dupatta",
  "🧣 Scarf (Rayon & Viscose)",
  "🙏 Pitambari & Ramnami Shawl",
  "👔 Cotton & Polyester Shirting/Suiting Fabric (Than)",
  "🏫 Uniform Fabric",
  "🌸 Synthetic Saree",
  "🌿 Cotton Saree",
  "👗 Dress Material",
  "✨ Brocade Fabric",
  "🧥 Shawl & Stoles"
];

export const features = [
  {
    icon: Camera,
    title: "Post in seconds",
    text: "Add a photo or video, set the price, quantity and cloth type, and your listing is live for everyone.",
  },
  {
    icon: Search,
    title: "A feed made for clothes",
    text: "Scroll through fresh listings from real people and search to find the exact piece you want.",
  },
  {
    icon: MessageCircle,
    title: "Chat that keeps up",
    text: "Text and voice messages with live delivery and read ticks, so you always know where the conversation stands.",
  },
  {
    icon: Phone,
    title: "Voice and video calls",
    text: "See the fabric and the fit before you pay. Call the seller straight from the app and flip the camera mid-call.",
  },
  {
    icon: ShieldCheck,
    title: "Private by design",
    text: "Photos, videos and voice notes are kept in private storage. Block or report anyone, and delete your account whenever you like.",
  },
  {
    icon: Bot,
    title: "Built-in assistant",
    text: "Ask the ClothMarket assistant for help with fabrics, sizing and styling ideas without leaving the app.",
  },
];

export const steps = [
  {
    icon: UserPlus,
    title: "Create your account",
    text: "Sign up with your email and a one-time code. It takes under a minute.",
  },
  {
    icon: Shirt,
    title: "Post or discover",
    text: "List what you want to sell, or browse the feed and search for what you want to buy.",
  },
  {
    icon: Handshake,
    title: "Chat, call, close the deal",
    text: "Message the seller, ask for a video call to check the cloth, then agree the details together.",
  },
];

// IMPORTANT: these are SAMPLE reviews so the layout can be seen before launch.
// They are NOT from real users. Replace them with real feedback (and set isSample to false)
// before publishing, or remove the section from src/App.jsx.
export const testimonials = [
  {
    name: "Sample reviewer",
    role: "Buyer",
    quote:
      "I could ask for a video call and see the cloth in real light before paying. That alone made it worth it.",
    isSample: true,
  },
  {
    name: "Sample reviewer",
    role: "Seller",
    quote:
      "Posting takes a minute and buyers message me directly. No more long back-and-forth on other apps.",
    isSample: true,
  },
  {
    name: "Sample reviewer",
    role: "Buyer",
    quote:
      "The feed is clean and the chat shows when my message is delivered. Simple and fast.",
    isSample: true,
  },
];
