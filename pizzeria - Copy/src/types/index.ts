// ============================================================
// Shared TypeScript types for the Rosso Mille Miglia site
// ============================================================

export type ToppingShape = "circle" | "leaf" | "ring" | "square" | "crescent";

/** One kind of topping scattered across the pizza in the SVG spinner. */
export interface ToppingSpec {
  shape: ToppingShape;
  color: string;
  /** Relative radius of each piece (SVG units, base canvas is 200x200). */
  size: number;
  /** How many pieces to scatter. */
  count: number;
  /** Optional second color for two-tone toppings (e.g. pepperoni edge). */
  edge?: string;
}

/** Everything the PizzaSpinner needs to render one pizza variant. */
export interface PizzaVisual {
  /** Sauce layer fill. */
  sauce: string;
  /** Cheese layer fill. */
  cheese: string;
  /** Color of the molten mozzarella spots on the cheese. */
  cheeseSpots: string;
  /** Scattered toppings, drawn on top of the cheese. */
  toppings: ToppingSpec[];
}

/** A single menu line item (used for every dish across categories). */
export interface MenuItem {
  id: string;
  name: string;
  /** Car/racing brand the pizza is named after, or a note like "für 2 Personen". */
  note?: string;
  /** German ingredient list / short description. */
  description: string;
  /** Price in EUR. */
  price: number;
}

export type CategoryId =
  | "antipasti"
  | "insalate"
  | "pizza"
  | "pasta"
  | "carne"
  | "pesce"
  | "vegetariano"
  | "dolce";

export interface MenuCategory {
  id: CategoryId;
  /** German display label. */
  label: string;
  /** Italian flourish / subtitle. */
  subtitle: string;
  image: string;
  items: MenuItem[];
}

/** A signature pizza with the extra data needed for the animated spinner + cards. */
export interface Pizza extends MenuItem {
  visual: PizzaVisual;
  image: string;
  /** "black" renders the squid-ink (schwarzer Teig) crust. */
  dough?: "classic" | "black";
  isFeatured?: boolean;
}

// ---------------- Orders ----------------

export interface OrderLineItem {
  pizzaId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface OrderPayload {
  name: string;
  phone: string;
  email: string;
  address: string;
  items: OrderLineItem[];
  notes?: string;
  total: number;
}

export interface ContactPayload {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

export interface ApiResult {
  ok: boolean;
  message?: string;
  id?: string;
}
