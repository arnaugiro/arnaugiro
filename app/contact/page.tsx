import type { Metadata } from "next";
import Email from "@/components/Email";

// Not in the menu: the email is always in the footer. Kept so old links still work.
export const metadata: Metadata = {
  title: "Contact",
  description: "Write to Arnau Giró: hey@arnaugiro.com",
};

export default function Page() {
  return (
    <div className="in contact">
      <h1 className="sr">Contact</h1>
      <Email />
    </div>
  );
}
