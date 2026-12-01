import type { ReactNode } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  other: {
    "facebook-domain-verification": "szssnn6pnh4t40hq44x1z3nz1p7yga",
    "p:domain_verify": "d271a586899687f3329e33dd3cb0f4ea",
  },
};

type Props = {
  children: ReactNode;
};

export default function RootLayout({ children }: Props) {
  return children;
}
