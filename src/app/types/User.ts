export type User = {
  name: string;
  title: string;
  city: string;
  email: string;
  introduction: string;
  desirre: string;
  role: string;
  links?: { link: string; name: string }[];
};
