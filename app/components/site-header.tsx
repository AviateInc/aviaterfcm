"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Menu, Phone, X } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import aviateLogo from "../../public/Aviate_rfcm_gold.png";

export default function SiteHeader() {
    const [open, setOpen] = useState(false);
    const menuId = useId();
    const container = useRef<HTMLDivElement>(null);
    const trigger = useRef<HTMLButtonElement>(null);
    const pathname = usePathname();

    useEffect(() => {
        if (!open) {
            return;
        }

        function handleOutside(event: PointerEvent) {
            if (event.target instanceof Node && !container.current?.contains(event.target)) {
                setOpen(false);
            }
        }

        function handleEscape(event: globalThis.KeyboardEvent) {
            if (event.key === "Escape") {
                setOpen(false);
                trigger.current?.focus();
            }
        }

        document.addEventListener("pointerdown", handleOutside);
        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener("pointerdown", handleOutside);
            document.removeEventListener("keydown", handleEscape);
        };
    }, [open]);

    return (
        <header className="flex items-center justify-between gap-4 px-1 pb-4 font-sans text-slate-50 sm:gap-x-6 sm:pb-6">
            <Link
                href="/"
                className="flex shrink-0 items-center gap-2 rounded-sm text-base font-bold tracking-widest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d4af37] sm:gap-3 sm:text-xl"
                aria-label="Aviate RFCM home"
            >
                <Image
                    src={aviateLogo}
                    alt=""
                    aria-hidden="true"
                    className="h-14 w-auto shrink-0 object-contain sm:h-10"
                    sizes="(min-width: 640px) 60px, 84px"
                />
                <span>
                    AVIATE{" "}
                    <span className="block text-xs font-normal tracking-widest text-slate-400 sm:ml-1 sm:inline sm:text-sm">
                        RFCM
                    </span>
                </span>
            </Link>

            <div className="flex min-w-0 shrink-0 items-center justify-end gap-3 sm:gap-5">
                <div className="hidden min-w-0 flex-col gap-1 text-right text-sm leading-relaxed font-semibold text-slate-300 md:flex lg:flex-row lg:items-center lg:gap-3">
                    <a
                        href="tel:+19169934000"
                        className="link link-hover rounded-sm whitespace-nowrap underline-offset-4 focus-visible:outline-2 focus-visible:outline-[#d4af37]"
                    >
                        (916) 993-4000
                    </a>

                    <span className="hidden text-[#d4af37] lg:inline" aria-hidden="true">
                        |
                    </span>

                    <a
                        href="mailto:sales@aviaterfcm.com"
                        className="link link-hover min-w-0 rounded-sm break-all underline-offset-4 focus-visible:outline-2 focus-visible:outline-[#d4af37]"
                    >
                        sales@aviaterfcm.com
                    </a>
                </div>

                <div
                    ref={container}
                    className="relative shrink-0"
                    onBlur={(event) => {
                        if (!event.currentTarget.contains(event.relatedTarget)) {
                            setOpen(false);
                        }
                    }}
                >
                    <button
                        ref={trigger}
                        type="button"
                        className="btn btn-ghost size-11 min-h-11 rounded-xl border border-white/15 bg-transparent p-0 text-[#d4af37] shadow-none hover:border-[#d4af37]/50 hover:bg-white/5 focus-visible:outline-[#d4af37]"
                        aria-label={open ? "Close navigation" : "Open navigation"}
                        aria-expanded={open}
                        aria-controls={menuId}
                        onClick={() => setOpen((value) => !value)}
                    >
                        {open ? (
                            <X className="size-6" aria-hidden="true" />
                        ) : (
                            <Menu className="size-6" aria-hidden="true" />
                        )}
                    </button>

                    {open && (
                        <nav
                            id={menuId}
                            aria-label="Main navigation"
                            className="absolute top-full right-0 z-50 mt-3 w-64 max-w-[calc(100vw-2rem)] rounded-2xl border border-white/15 bg-[#101c24] p-2 shadow-xl shadow-black/30"
                        >
                            <ul className="menu w-full gap-1 p-0 text-base">
                                <li>
                                    <Link
                                        href="/"
                                        aria-current={
                                            pathname === "/" || pathname === "/home"
                                                ? "page"
                                                : undefined
                                        }
                                        className="min-h-11 rounded-xl px-4 py-3 text-slate-200 hover:bg-white/5 hover:text-[#d4af37] focus-visible:outline-[#d4af37] aria-[current=page]:bg-white/5 aria-[current=page]:text-[#d4af37]"
                                        onClick={() => setOpen(false)}
                                    >
                                        Home
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/services/"
                                        aria-current={
                                            [
                                                "/services",
                                                "/sika-sarnafil",
                                                "/water-treatment-services",
                                            ].includes(pathname.replace(/\/$/, "")) ||
                                            pathname.startsWith("/water-treatment-services/")
                                                ? "page"
                                                : undefined
                                        }
                                        className="min-h-11 rounded-xl px-4 py-3 text-slate-200 hover:bg-white/5 hover:text-[#d4af37] focus-visible:outline-[#d4af37] aria-[current=page]:bg-white/5 aria-[current=page]:text-[#d4af37]"
                                        onClick={() => setOpen(false)}
                                    >
                                        Services
                                    </Link>
                                </li>
                                <li className="mt-2 border-t border-white/10 pt-2 md:hidden">
                                    <a
                                        href="tel:+19169934000"
                                        className="min-h-11 gap-3 rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-white/5 hover:text-[#d4af37] focus-visible:outline-[#d4af37]"
                                        onClick={() => setOpen(false)}
                                    >
                                        <Phone
                                            className="size-4 shrink-0 text-[#d4af37]"
                                            aria-hidden="true"
                                        />
                                        <span>(916) 993-4000</span>
                                    </a>
                                </li>
                                <li className="md:hidden">
                                    <a
                                        href="mailto:sales@aviaterfcm.com"
                                        className="min-h-11 gap-3 rounded-xl px-4 py-3 text-sm text-slate-300 hover:bg-white/5 hover:text-[#d4af37] focus-visible:outline-[#d4af37]"
                                        onClick={() => setOpen(false)}
                                    >
                                        <Mail
                                            className="size-4 shrink-0 text-[#d4af37]"
                                            aria-hidden="true"
                                        />
                                        <span className="min-w-0 break-all">
                                            sales@aviaterfcm.com
                                        </span>
                                    </a>
                                </li>
                            </ul>
                        </nav>
                    )}
                </div>
            </div>
        </header>
    );
}
