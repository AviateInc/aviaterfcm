import { createElement, Fragment, type ReactNode } from "react";
import type { WaterTreatmentContentNode } from "../data/water-treatment";

const contentStyles: Record<string, string> = {
    p: "text-base leading-7 text-slate-300",
    h2: "pt-4 text-2xl leading-tight font-medium tracking-tight text-slate-50",
    h3: "pt-4 text-2xl leading-tight font-medium tracking-tight text-slate-50",
    h4: "pt-3 text-xl leading-tight font-medium text-slate-50",
    ul: "list-disc space-y-2 pl-6 text-base leading-7 text-slate-300 marker:text-[#d4af37]",
    ol: "list-decimal space-y-2 pl-6 text-base leading-7 text-slate-300 marker:text-[#d4af37]",
    li: "pl-1",
    strong: "font-semibold text-slate-100",
    em: "italic",
    blockquote: "border-l-2 border-[#d4af37] pl-5 text-base leading-7 text-slate-300",
};

function renderNode(node: WaterTreatmentContentNode, key: string): ReactNode {
    if (node.tag === "text") {
        return node.text;
    }

    if (node.tag === "br") {
        return <br key={key} />;
    }

    if (node.tag === "wbr") {
        return <wbr key={key} />;
    }

    const children = node.children?.map((child, index) => renderNode(child, `${ key }-${ index }`));

    if (!Object.hasOwn(contentStyles, node.tag)) {
        return <Fragment key={ key }>{ children }</Fragment>;
    }

    return createElement(
        node.tag === "h3" ? "h2" : node.tag,
        { key, className: contentStyles[node.tag] },
        children,
    );
}

export default function WaterTreatmentContent({ nodes }: { nodes: WaterTreatmentContentNode[] }) {
    return (
        <div className="space-y-5">
            { nodes.map((node, index) => renderNode(node, String(index))) }
        </div>
    );
}
