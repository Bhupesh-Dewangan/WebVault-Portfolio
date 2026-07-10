export const MAINTAINER = {
  name: "Bhupesh Dewangan",
  email: "bhupeshdewangan2004@gmail.com",
  website: "https://bhupesh.in/",
  github: "https://github.com/Bhupesh-Dewangan",
  linkedin: "https://www.linkedin.com/in/bhupesh--dewangan/",
  instagram: "https://www.instagram.com/bhupesh_dewangan_16/",
} as const;

export const MAINTAINER_LINKS = [
  { label: "bhupesh.in", href: MAINTAINER.website },
  { label: "GitHub", href: MAINTAINER.github },
  { label: "LinkedIn", href: MAINTAINER.linkedin },
  { label: "Instagram", href: MAINTAINER.instagram },
] as const;
