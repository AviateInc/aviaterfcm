import type { Metadata } from "next";
import Link from "next/link";
import garrattCallahanLogo from "../../public/Garrat-Callahan-logo-no-tagline.webp";
import ServiceDetail from "../components/service-detail";

export const metadata: Metadata = {
    title: "Water Treatment Products & Services | Aviate RFCM",
    description:
        "Water treatment services, laboratory analysis, chemical safety, and water treatment products and systems from Aviate RFCM and Garratt-Callahan.",
};

const sections = [
    {
        id: "water-treatment-services",
        title: "Water Treatment Services",
        introduction:
            "Your water treatment service is based on a thorough assessment of your water quality and system performance. Our services address all types of water systems across all types of industries, including:",
        items: [
            {
                title: "Legionella Risk Minimization",
                href: "/water-treatment-services/waterborne-pathogens/",
                description:
                    "reduce your risk for Legionella and other waterborne pathogens with our multi-barrier approach.",
            },
            {
                title: "Laboratory Analysis",
                href: "/water-treatment-services/analytical-laboratory/",
                description:
                    "receive accurate results with our certified laboratory located in our Burlingame headquarters.",
            },
            {
                title: "Onsite Training",
                href: "/water-treatment-services/onsite-training/",
                description:
                    "knowledge is power so we\u2019re dedicated to empowering customers with the science behind our water treatment services.",
            },
            {
                title: "Management Software",
                href: "/water-treatment-services/management-software/",
                description:
                    "reduce costs by monitoring your water systems with our Energy and Process Management software.",
            },
            {
                title: "Chemical Safety",
                href: "/water-treatment-services/safety-first/",
                description:
                    "our hands-free G-C ChemFeed\u2122 systems eliminate contact with chemicals. Keeping your personnel safe is our priority.",
            },
        ],
    },
    {
        id: "water-treatment-products",
        title: "Water Treatment Products",
        introduction:
            "Every Garratt-Callahan program is a custom solution, specifically designed, monitored and maintained for your facilities. We offer a complete arsenal of products to meet your needs, including:",
        items: [
            {
                title: "Boiler Water Treatment",
                href: "/water-treatment-services/boiler-water-treatment/",
                description:
                    "control scale, corrosion, and sludge build-up throughout your boiler system for peak efficiency.",
            },
            {
                title: "Cooling Water Treatment",
                href: "/water-treatment-services/cooling-water-treatment/",
                description:
                    "reduce energy and maintenance costs while complying with environmental regulations.",
            },
            {
                title: "Waste Water Solutions",
                href: "/water-treatment-services/waste-water-solutions/",
                description:
                    "meet all the new demanding standards for wastewater and process water treatment with our specialty chemicals.",
            },
            {
                title: "Reverse Osmosis",
                href: "/water-treatment-services/reverse-osmosis/",
                description:
                    "maximize efficiency and maintain the health of your reverse osmosis and pretreatment equipment.",
            },
            {
                title: "Water Treatment Equipment",
                href: "/water-treatment-services/equipment-innovation/",
                description:
                    "access a versatile line of storage, feed and monitoring equipment in conjunction with our network of installation partners.",
            },
            {
                title: "Safe Chemical Cleaning",
                href: "/water-treatment-services/safer-chemical-cleaning/",
                description:
                    "remove deposits and condition metal surfaces safely with Garratt-Callahan\u2019s safe-acid alternatives.",
            },
            {
                title: "Bioaugmentation",
                href: "/water-treatment-services/bioaugmentation/",
                description:
                    "use natural microorganisms to break down and eliminate complex organic wastes.",
            },
            {
                title: "Secondary Disinfection",
                href: "/water-treatment-services/secondary-disinfection/",
                description:
                    "treat all components of your water system, including moving water and point-of-use areas like sinks, showerheads, and fountains.",
            },
        ],
    },
];

export default function WaterTreatmentServicesPage() {
    return (
        <ServiceDetail
            title="Water Treatment Products & Services"
            description="With over 113 years of practical experience, customer service, and industry knowledge, Garratt-Callahan clients trust our water treatment expertise. Our products and services are designed to keep your water treatment program up-to-date and continually effective. We serve all types of industries, helping clients manage their water systems."
            logo={ garrattCallahanLogo }
            logoAlt="Garratt-Callahan logo"
        >
            <div className="mt-8 grid gap-6 xl:grid-cols-2 lg:gap-8">
                { sections.map((section) => (
                    <section
                        key={ section.id }
                        aria-labelledby={ section.id }
                        className="min-w-0 rounded-2xl border border-white/10 bg-slate-950/20 p-5 sm:p-6"
                    > 

                        <h2
                            id={ section.id }
                            className="text-2xl leading-tight font-medium tracking-tight text-slate-50"
                        >
                            { section.title }
                        </h2>

                        <p className="mt-4 text-base leading-7 text-slate-300">
                            { section.introduction }
                        </p>

                        <ul className="mt-6 list-disc space-y-5 pl-5 text-base leading-7 text-slate-300 marker:text-[#d4af37]">
                            { section.items.map((item) => (
                                <li key={ item.href } className="pl-1">
                                    <Link
                                        href={ item.href }
                                        className="link link-hover rounded-sm font-semibold text-blue-300 underline-offset-4 hover:text-[#d4af37] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d4af37]"
                                    >
                                        { item.title }
                                    </Link>{" "}
                                    &ndash; { item.description }
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
            </div>
            
            <p className="mt-8 max-w-4xl rounded-r-xl border-l-2 border-[#d4af37] bg-slate-950/20 p-5 text-base leading-7 text-slate-300 sm:p-6">
                As an Aviate RFCM and Garratt-Callahan client, you receive advice on system and
                equipment operation from experts. From G-C&rsquo;s certified laboratory that follows
                State and Federal EPA standards to our comprehensive knowledge of the G-C chemical
                products, you have access to world-class water treatment solutions.
            </p>
        </ServiceDetail>
    );
}
