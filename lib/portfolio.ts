export const isPortfolioDemo = process.env.NEXT_PUBLIC_PORTFOLIO_DEMO !== "false";

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://kindpath-concept.vercel.app";
