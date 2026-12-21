import PremiumCTA from "@/components/PremiumCTA";

interface ArticleMidProductCTAProps {
  articleSlug?: string;
  compactProduct?: "sleeve" | "wrap";
  headline?: string;
  text?: string;
}

const ArticleMidProductCTA = ({
  articleSlug,
  compactProduct,
  headline,
  text,
}: ArticleMidProductCTAProps) => (
  <aside aria-label="Recommended FlexiKnee product" data-article-mid-cta={compactProduct ? undefined : true}>
    <PremiumCTA
      articleSlug={articleSlug}
      headline={headline}
      text={text}
      compactProduct={compactProduct}
      placement="mid_article"
    />
  </aside>
);

export default ArticleMidProductCTA;
