"use client";

import { createContext, useCallback, useContext, useState, type ComponentProps, type ReactNode } from "react";
import ContactModal from "./ContactModal";
import { ArrowButton } from "./ui";

const OpenContact = createContext<() => void>(() => {});

/** Owns the single contact-form pop-up so any CTA on any page can open it. */
export function ContactProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const show = useCallback(() => setOpen(true), []);
  return (
    <OpenContact.Provider value={show}>
      {children}
      <ContactModal open={open} onClose={() => setOpen(false)} />
    </OpenContact.Provider>
  );
}

export const useContact = () => useContext(OpenContact);

/** ArrowButton that opens the contact form instead of navigating. */
export function ContactButton(props: Omit<ComponentProps<typeof ArrowButton>, "href" | "onClick">) {
  const open = useContact();
  return <ArrowButton {...props} onClick={open} />;
}
