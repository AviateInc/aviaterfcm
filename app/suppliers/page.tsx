import type { Metadata } from "next";
import SiteHeader from "../components/site-header";

export const metadata: Metadata = {
    title: "Suppliers | Aviate RFCM",
    description: "Supplier and product enquiries for Aviate Roofing, Flooring and Construction Materials.",
};

export default function SuppliersPage() {
    return (
        <main className="flex-1 bg-[#101c24] py-8 font-sans text-slate-50 sm:py-10">
            <div className="mx-auto w-[calc(100%-2rem)] max-w-[1600px]">
                <SiteHeader />
                <section
                    aria-labelledby="suppliers-heading"
                    className="card mt-4 rounded-2xl border border-white/10 bg-slate-800/40 p-6 sm:mt-6 sm:rounded-3xl sm:p-8 lg:p-10"
                >
                    <p className="mb-3 flex items-center gap-2.5 text-sm font-semibold tracking-[0.17em] text-[#d4af37] uppercase">
                        <span className="h-0.5 w-7 bg-current" aria-hidden="true" />
                        Aviate RFCM
                    </p>
                    <h1
                        id="suppliers-heading"
                        className="text-3xl leading-tight font-medium tracking-tight sm:text-4xl lg:text-5xl"
                    >
                        Suppliers
                    </h1>
                    <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
                        Roofing, flooring and construction materials.
                    </p>
                    <div className="mt-8 max-w-2xl border-t border-white/10 pt-6">
                        <h2 className="text-xl font-medium text-slate-100">
                            Supplier and product enquiries
                        </h2>
                        <p className="mt-3 text-base leading-7 text-slate-300">
                            Contact our sales team for supplier and product information.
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
