import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import sikaLogo from "../../public/Sika.png";
import garrattCallahanLogo from "../../public/Garrat-Callahan-logo-no-tagline.webp";
import SiteHeader from "../components/site-header";

export const metadata: Metadata = {
    title: "Services | Aviate RFCM",
    description:
        "Roofing and flooring systems, sealants, membranes, water treatment chemicals, cleaners and systems from Aviate RFCM.",
};

export default function ServicesPage() {
    return (
        <main className="flex-1 bg-[#101c24] py-8 font-sans text-slate-50 sm:py-10">
            <div className="mx-auto w-[calc(100%-2rem)] max-w-[1600px]">
                <SiteHeader />
                <section
                    aria-labelledby="services-heading"
                    className="card mt-4 rounded-2xl border border-white/10 bg-slate-800/40 p-6 sm:mt-6 sm:rounded-3xl sm:p-8 lg:p-10"
                >
                    <p className="mb-3 flex items-center gap-2.5 text-sm font-semibold tracking-[0.17em] text-[#d4af37] uppercase">
                        <span className="h-0.5 w-7 bg-current" aria-hidden="true" />
                        Aviate RFCM
                    </p>

                    <h1
                        id="services-heading"
                        className="text-3xl leading-tight font-medium tracking-tight sm:text-4xl lg:text-5xl"
                    >
                        Services
                    </h1>

                    <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
                        Roofing, flooring and construction materials.
                    </p>

                    <div className="mt-8 grid gap-6 md:grid-cols-2 lg:gap-8">
                        <article
                            aria-labelledby="sika-services-heading"
                            className="flex min-w-0 flex-col rounded-2xl border border-white/10 bg-slate-950/20 p-5 sm:p-6"
                        >
                            <div className="flex h-24 items-center justify-center md:justify-start sm:h-28">
                                <Image
                                    src={sikaLogo}
                                    alt="Sika logo"
                                    className="h-32 w-auto max-w-full object-contain sm:h-32"
                                />
                            </div>
                            <h2
                                id="sika-services-heading"
                                className="mt-6 text-2xl leading-tight font-medium tracking-tight text-slate-50"
                            >
                                <Link
                                    href="/sika-sarnafil/"
                                    className="inline-flex min-h-11 items-center rounded-sm underline-offset-4 hover:text-[#d4af37] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d4af37]"
                                >
                                    Sika Roofing &amp; Flooring
                                </Link>
                            </h2>
                            <p className="mt-3 text-base leading-7 text-slate-300">
                                We can get you everything from sealants, and membranes, to complete
                                roofing systems and flooring systems.
                            </p>
                        </article>

                        <article
                            aria-labelledby="water-treatment-heading"
                            className="flex min-w-0 flex-col rounded-2xl border border-white/10 bg-slate-950/20 p-5 sm:p-6"
                        >
                            <div className="flex h-24 items-center justify-start sm:h-28">
                                <Image
                                    src={garrattCallahanLogo}
                                    alt="Garratt-Callahan logo"
                                    className="h-32 w-auto max-w-full object-contain sm:h-24"
                                />
                            </div>
                            <h2
                                id="water-treatment-heading"
                                className="mt-6 text-2xl leading-tight font-medium tracking-tight text-slate-50"
                            >
                                <Link
                                    href="/water-treatment-services/"
                                    className="inline-flex min-h-11 items-center rounded-sm underline-offset-4 hover:text-[#d4af37] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d4af37]"
                                >
                                    Water Treatment
                                </Link>
                            </h2>
                            <p className="mt-3 text-base leading-7 text-slate-300">
                                We can provide you everything from water treatment chemicals, and
                                cleaners to complete water treatment systems.
                            </p>
                        </article>
                    </div>

                    <div className="mt-8 max-w-2xl border-t border-white/10 pt-6">
                        <h2 className="text-xl font-medium text-slate-100">
                            Service and product enquiries
                        </h2>

                        <p className="mt-3 text-base leading-7 text-slate-300">
                            Contact our sales team for service and product information.
                        </p>

                        <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap">
                            <a
                                href="mailto:sales@aviaterfcm.com"
                                className="btn h-auto min-h-11 max-w-full border-blue-300 bg-blue-300 px-4 py-3 text-slate-950 shadow-none hover:border-blue-200 hover:bg-blue-200 focus-visible:outline-blue-300"
                            >
                                <span className="min-w-0 break-all">sales@aviaterfcm.com</span>
                            </a>
                            <a
                                href="tel:+19169934000"
                                className="btn btn-outline min-h-11 border-white/25 text-slate-100 hover:border-[#d4af37] hover:bg-white/5 hover:text-[#d4af37] focus-visible:outline-[#d4af37]"
                            >
                                (916) 993-4000
                            </a>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}
