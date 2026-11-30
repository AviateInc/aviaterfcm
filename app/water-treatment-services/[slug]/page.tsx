import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import garrattCallahanLogo from "../../../public/Garrat-Callahan-logo-no-tagline.webp";
import ServiceDetail from "../../components/service-detail";
import WaterTreatmentContent from "../../components/water-treatment-content";
import { getWaterTreatmentArticle, waterTreatmentArticles } from "../../data/water-treatment";
import { waterTreatmentImages } from "../../data/water-treatment-images";

type ArticlePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
    return waterTreatmentArticles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
    const { slug } = await params;
    const article = getWaterTreatmentArticle(slug);

    if (!article) {
        notFound();
    }

    return { title: `${ article.title } | Aviate RFCM`, description: article.description };
}

export default async function WaterTreatmentArticlePage({ params }: ArticlePageProps) {
    const { slug } = await params;
    const article = getWaterTreatmentArticle(slug);

    if (!article) {
        notFound();
    }

    return (
        <ServiceDetail
            title={ article.title }
            logo={ garrattCallahanLogo }
            logoAlt="Garratt-Callahan logo"
            backHref="/water-treatment-services/"
            backLabel="Back to water treatment"
        >
            <div className="mt-8 max-w-5xl">
                <Image
                    src={ waterTreatmentImages[article.image.file] }
                    alt={ article.image.alt }
                    sizes="(min-width: 1152px) 1024px, calc(100vw - 80px)"
                    className="h-auto w-full rounded-2xl border border-white/10"
                    preload
                />
                <div className="mt-8 max-w-4xl">
                    <WaterTreatmentContent nodes={ article.nodes } />
                </div>
            </div>
        </ServiceDetail>
    );
}
