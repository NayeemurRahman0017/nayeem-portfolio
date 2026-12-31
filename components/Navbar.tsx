"use client";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [{ href: "/#about", label: "About" }, { href: "/#skills", label: "Skills" }, { href: "/#education", label: "Education" }, { href: "/#projects", label: "Projects" }, { href: "/#contact", label: "Contact" }];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><nav className="nav shell" aria-label="Main navigation">
    <Link href="/" className="brand" onClick={() => setOpen(false)}><span className="brand-mark">N<span>.</span></span><span>Nayeem<span className="brand-muted">.dev</span></span></Link>
    <AnimatePresence initial={false}>
      {open && <motion.div
        className="nav-links nav-links-open"
        initial={{ opacity: 0, y: -8, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -8, scale: 0.98 }}
        transition={{ duration: 0.2 }}
      >
        {links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
        <Link className="nav-cta" href="/#contact" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={15}/></Link>
      </motion.div>}
    </AnimatePresence>
    <div className="nav-links nav-links-desktop">
      {links.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}
      <Link className="nav-cta" href="/#contact">Let’s talk <ArrowUpRight size={15}/></Link>
    </div>
    <motion.button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} whileTap={{ scale: 0.9 }}>{open ? <X/> : <Menu/>}</motion.button>
  </nav></header>;
}
