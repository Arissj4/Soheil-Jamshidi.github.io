export type Project = {
  image: string,
  title: string,
  description: string,
  stacks: string[],
  links: {
      name: string,
      link: string
    }[]
}