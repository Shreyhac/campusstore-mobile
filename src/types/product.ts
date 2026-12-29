// A10: the Product model, matching the columns we read from the products table.
// Database ids are numbers; we store them as strings, the same as Category.id.
export type Product = {
  id: string;
  name: string;
  image: string;
  category_id: string; // the id of the category this product belongs to
  quantity: string; // pack size shown to the student, e.g. "Pack of 2"
  price: number; // a number; the ₹ sign is added in the UI
};
