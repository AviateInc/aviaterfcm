import articleData from "./water-treatment-articles.json";

export type WaterTreatmentContentNode = {
    tag: string;
    text?: string;
    children?: WaterTreatmentContentNode[];
};

export type WaterTreatmentArticle = {
    slug: string;
    title: string;
    label: string;
    sourceUrl: string;
    retrievedOn: string;
    description: string;
    image: { file: string; alt: string; sourceUrl: string; width: number; height: number };
    nodes: WaterTreatmentContentNode[];
};

export const waterTreatmentArticles = articleData as WaterTreatmentArticle[];

export function getWaterTreatmentArticle(slug: string) {
    return waterTreatmentArticles.find((article) => article.slug === slug);
}
