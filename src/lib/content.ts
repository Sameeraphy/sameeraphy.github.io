export const contentTypes = ["tool", "development", "resource", "article"] as const;

export type ContentType = (typeof contentTypes)[number];

const sectionPaths: Record<ContentType, string> = {
  tool: "tools",
  development: "developments",
  resource: "resources",
  article: "articles",
};

export function isContentType(value: string): value is ContentType {
  return contentTypes.some((type) => type === value);
}

export function getSectionPath(type: ContentType): string {
  return sectionPaths[type];
}
