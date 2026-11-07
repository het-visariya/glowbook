// Packages, memberships and first-visit offers.
// The Offers section hides itself when this array is empty.

export const offers = [
  {
    id: "first-visit",
    name: "First Visit Offer",
    details: "15% off any one service on your first booking.",
    price: null,
    priceNote: "",
    highlight: false,
  },
  {
    id: "bridal-glow",
    name: "Bridal Glow Package",
    details:
      "Bridal HD makeup, pre-bridal facial, hair spa, mani-pedi and trial session.",
    price: 32000,
    priceNote: "",
    highlight: true,
  },
  {
    id: "monthly-care",
    name: "Monthly Care Membership",
    details:
      "One hair spa, one clean-up and one mani-pedi every month, plus 10% off all services.",
    price: 3999,
    priceNote: "/ month",
    highlight: false,
  },
];

export default offers;
