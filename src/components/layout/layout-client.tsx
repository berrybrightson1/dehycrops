"use client";

import { createContext, useContext, useState, useCallback } from "react";
import { Header } from "./header";
import { Footer } from "./footer";
import { DecorativeBackground } from "./decorative-background";
import { ContactFormModal } from "@/components/forms/contact-form";
import { SearchModal } from "@/components/search-modal";

interface ContactContextType {
  openContact: (subject?: string) => void;
  openPartner: () => void;
}

const ContactContext = createContext<ContactContextType | null>(null);

export function useContact() {
  const ctx = useContext(ContactContext);
  if (!ctx) return null;
  return ctx;
}

export function LayoutClient({ children }: { children: React.ReactNode }) {
  const [contactOpen, setContactOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);

  const openContact = useCallback((subject = "") => {
    setContactSubject(subject);
    setContactOpen(true);
  }, []);

  const openPartner = useCallback(() => {
    setContactSubject("Partnership Inquiry");
    setContactOpen(true);
  }, []);

  return (
    <ContactContext.Provider value={{ openContact, openPartner }}>
      <DecorativeBackground />
      <Header onPartnerClick={openPartner} onSearchClick={() => setSearchOpen(true)} />
      <main className="relative">{children}</main>
      <Footer />
      <ContactFormModal
        open={contactOpen}
        onOpenChange={setContactOpen}
        defaultSubject={contactSubject}
        submitToWhatsApp={contactSubject === "Partnership Inquiry"}
      />
      <SearchModal open={searchOpen} onOpenChange={setSearchOpen} />
    </ContactContext.Provider>
  );
}
