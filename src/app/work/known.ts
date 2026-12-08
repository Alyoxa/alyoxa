/** Project fields still marked "TODO" (or empty) are treated as unknown and never shown. */
export const known = (value?: string | null) => (value && value.trim() && value.trim().toUpperCase() !== "TODO" ? value : undefined);
export const caseStudyPath = (id: string) => `/work/${id}` as const;
/** Brand name for titles: the part after "Person, " in the client field, else the project name. */
export const brandName = (project: { name: string; client?: string }) => known(project.client)?.split(",").pop()?.trim() ?? project.name;
type CaseStudySource = { id: string; name: string; type: string; client?: string; location?: string; description: string };
export const caseStudySeo = (project: CaseStudySource) => {
  const brand = brandName(project), where = known(project.location);
  return {
    name: `${brand} case study`,
    title: `${brand} Case Study: ${project.type.toLowerCase().replace(/\b\w/g, c => c.toUpperCase())} | ALYOXA`,
    description: `How ALYOXA worked with ${brand}${where ? ` (${where})` : ""}. ${project.description}`.slice(0, 300),
    type: "WebPage",
  };
};
