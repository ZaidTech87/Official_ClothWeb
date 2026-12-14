import { Download, Clock } from "lucide-react";
import Button from "./ui/Button.jsx";
import { site, hasApk } from "../config/site.js";

// One download button used everywhere.
//  - APK link configured (VITE_APK_URL): a real download link.
//  - Not configured yet: a clearly disabled "coming soon" button (nothing broken to click).
export default function DownloadButton({ variant = "primary", size = "lg", className = "" }) {
  if (hasApk) {
    return (
      <Button
        href={site.apkUrl}
        variant={variant}
        size={size}
        className={className}
        rel="noopener"
        download
      >
        <Download size={20} aria-hidden="true" />
        Download for Android
      </Button>
    );
  }

  return (
    <Button
      as="span"
      variant="disabled"
      size={size}
      className={className}
      role="button"
      aria-disabled="true"
    >
      <Clock size={20} aria-hidden="true" />
      APK coming soon
    </Button>
  );
}
