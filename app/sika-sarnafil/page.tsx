import type { Metadata } from "next";
import sikaLogo from "../../public/Sika.png";
import ServiceDetail from "../components/service-detail";

export const metadata: Metadata = {
    title: "Sika Sarnafil | Aviate RFCM",
    description: "Polymeric roofing membranes and system solutions for new buildings and renovation projects from Aviate RFCM and Sika Sarnafil.",
};

const paragraphs = [
    "Since 1962 Sika has been developing and producing high-quality polymeric roofing membranes and system solutions for new buildings and renovation projects. Modern roofing calls for innovative and lasting solutions. Sika Sarnafil\u2019s systems accommodate the visions of architects and meet the durability requirements of building owners. Both Aviate RFCM & Sika Sarnafil\u2019s highest goal is the reliable protection of man and material, plus the outstanding durability of our roofing membranes and systems. That\u2019s why we pay careful attention to quality in our choice of base materials, production, and installation so that your finished roof will meet your high expectations.",
    "Sika Sarnafil is present in all key markets in Europe, North America, and Asia, and Aviate RFCM is expanding its abilities with both the State of CA and the federal government. We support you along with every milestone of every project phase from design to completion of construction.",
    "Sika Sarnafil\u2019s systems, products, and services are designed to precisely fit your local needs worldwide. With more than 50 years of roofing and waterproofing experience in locations all over the world, on buildings of all types and many diverse climates, Sika Sarnafil is the worldwide market leader in thermoplastic membrane technology.",
];

export default function SikaSarnafilPage() {
    return (
        <ServiceDetail title="Sika Sarnafil" logo={ sikaLogo } logoAlt="Sika logo">
            <section aria-labelledby="sika-partnership-heading" className="mt-8 max-w-4xl">
                <p className="mb-3 text-sm font-semibold tracking-[0.17em] text-[#d4af37] uppercase">
                    Why should you choose us?
                </p> 

                <h2
                    id="sika-partnership-heading"
                    className="text-2xl leading-tight font-medium tracking-tight text-balance text-slate-50 sm:text-3xl"
                >
                    Innovation. Quality. Partnerships.
                </h2>

                <div className="mt-6 space-y-5 text-base leading-7 text-slate-300">
                    { paragraphs.map((paragraph) => (
                        <p key={ paragraph }>{ paragraph }</p>
                    ))}
                </div> 

                <p className="mt-8 rounded-r-xl border-l-2 border-[#d4af37] bg-slate-950/20 p-5 text-base leading-7 text-slate-300 sm:p-6">
                    If you value what takes place inside your building, introduce yourself to a
                    company with a passion for what protects it. Sika Sarnafil is your source for
                    roofing and waterproofing peace of mind.
                </p>
            </section>
        </ServiceDetail>
    );
}
