// A9: the Category model. The database id is a number; we store it as a string
// because route params (/category/4) are always strings.
export type Category = {
  id: string;
  name: string;
  image: string;
};
