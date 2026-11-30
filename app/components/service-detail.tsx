import Image, { type ImageProps } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import SiteHeader from "./site-header";

type ServiceDetailProps = {
    title: string;
    description?: string;
    logo: ImageProps["src"];
    logoAlt: string;
    children?: ReactNode;
    backHref?: string;
    backLabel?: string;
};

export default function ServiceDetail({
    title,
    description,
    logo,
    logoAlt,
    children,
    backHref = "/services/",
    backLabel = "Back to services",
}: ServiceDetailProps) {
    return (
        <main className="flex-1 bg-[#101c24] py-8 font-sans text-slate-50 sm:py-10">
            <div className="mx-auto w-[calc(100%-2rem)] max-w-[1600px]">
                <SiteHeader />

                <Link
                    href={ backHref }
                    className="link link-hover mt-2 inline-flex min-h-11 items-center rounded-sm text-sm text-slate-300 underline-offset-4 hover:text-[#d4af37] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d4af37]"
                >
                    { backLabel }
                </Link>

                <section
                    aria-labelledby="service-heading"
                    className="card mt-4 rounded-2xl border border-white/10 bg-slate-800/40 p-6 sm:rounded-3xl sm:p-8 lg:p-10"
                >
                    <Image
                        src={ logo }
                        alt={ logoAlt }
                        className="mb-8 h-12 w-auto max-w-full self-start object-contain sm:h-14"
                    />

                    <p className="mb-3 flex items-center gap-2.5 text-sm font-semibold tracking-[0.17em] text-[#d4af37] uppercase">
                        <span className="h-0.5 w-7 bg-current" aria-hidden="true" />
                        Our services
                    </p>

                    <h1
                        id="service-heading"
                        className="text-3xl leading-tight font-medium tracking-tight text-balance sm:text-4xl lg:text-5xl"
                    >
                        { title }
                    </h1>

                    { description && (
                        <p className="mt-5 max-w-3xl text-base leading-7 text-slate-300">
                            { description }
                        </p>
                    )}
                    { children }

                    <div className="mt-8 border-t border-white/10 pt-6">
                        <h2 className="text-xl font-medium text-slate-100">Speak with our team</h2>
                    
                        <p className="mt-3 text-base leading-7 text-slate-300">
                            Contact our sales team for product information and enquiries.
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
