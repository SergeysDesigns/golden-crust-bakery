/* ═══════════════════════════════════════════════════════════
   ✏️ EDIT THIS FILE FOR EACH CLIENT
   ═══════════════════════════════════════════════════════════ */

const siteContent = {
  name: "Golden Crust Bakery",
  nameHighlight: "Crust",
  cuisine: "Artisan Bakery & Cafe",
  since: "2019",
  location: "Roseville, CA",
  tagline: "Fresh-baked breads, flaky pastries, and handcrafted desserts. Made from scratch every morning.",

  address: {
    street: "1234 Pleasant Grove Blvd",
    city: "Roseville, CA 95747",
  },
  phone: "(916) 555-0220",

  hours: {
    weekday: { days: "Tuesday to Friday", time: "6:00 am to 5:00 pm" },
    weekend: { days: "Saturday & Sunday", time: "7:00 am to 3:00 pm" },
  },

  stats: [
    { num: "6am", label: "Fresh Daily" },
    { num: "100%", label: "From Scratch" },
    { num: "4.8★", label: "320 Reviews" },
  ],

  aboutHeading: "Baked with care,",
  aboutAccent: " served with pride.",
  aboutText: [
    "We started Golden Crust because we believe your neighborhood deserves a real bakery. One where everything is made from scratch, by hand, every single morning.",
    "No frozen dough, no shortcuts. Just butter, flour, sugar, and a team that shows up before sunrise to make sure it's perfect before you walk in.",
  ],
  aboutQuote: "Best bakery in Roseville. The croissants are unreal.",
  aboutQuoteAttribution: "Google Review, 5 stars",

  images: {
    hero1: "https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=900",
    hero2: "https://images.pexels.com/photos/2135/food-france-morning-breakfast.jpg?auto=compress&cs=tinysrgb&w=900",
    hero3: "https://images.pexels.com/photos/461060/pexels-photo-461060.jpeg?auto=compress&cs=tinysrgb&w=900",
    about1: "https://images.pexels.com/photos/2280545/pexels-photo-2280545.jpeg?auto=compress&cs=tinysrgb&w=700",
    about2: "https://images.pexels.com/photos/1855214/pexels-photo-1855214.jpeg?auto=compress&cs=tinysrgb&w=700",
    croissant: "https://images.pexels.com/photos/3892469/pexels-photo-3892469.jpeg?auto=compress&cs=tinysrgb&w=600",
    doughnut: "https://images.pexels.com/photos/3338681/pexels-photo-3338681.jpeg?auto=compress&cs=tinysrgb&w=600",
    danish: "https://images.pexels.com/photos/205961/pexels-photo-205961.jpeg?auto=compress&cs=tinysrgb&w=600",
    handpie: "https://images.pexels.com/photos/2067436/pexels-photo-2067436.jpeg?auto=compress&cs=tinysrgb&w=600",
    cinnamonroll: "https://images.pexels.com/photos/4109998/pexels-photo-4109998.jpeg?auto=compress&cs=tinysrgb&w=600",
    sausageroll: "https://images.pexels.com/photos/6287525/pexels-photo-6287525.jpeg?auto=compress&cs=tinysrgb&w=600",
  },

  featuredItems: [
    { name: "Butter Croissant", desc: "Layers of flaky, golden pastry. Our most popular item.", price: "$4.50", size: "each", image: "croissant" },
    { name: "Glazed Doughnut", desc: "Classic raised doughnut with a light vanilla glaze.", price: "$2.50", size: "each", image: "doughnut" },
    { name: "Chocolate Danish", desc: "Puff pastry with chocolate custard, dusted with powdered sugar.", price: "$4.00", size: "each", image: "danish" },
    { name: "Chicken Hand Pie", desc: "Savory pastry filled with seasoned chicken and vegetables.", price: "$5.50", size: "each", image: "handpie" },
    { name: "Cinnamon Roll", desc: "Warm, gooey roll with cream cheese frosting.", price: "$4.50", size: "each", image: "cinnamonroll" },
    { name: "Sausage Roll", desc: "Seasoned pork wrapped in golden puff pastry.", price: "$5.00", size: "each", image: "sausageroll" },
  ],

  menuCategories: [
    {
      name: "Breads",
      items: [
        { name: "Sourdough Loaf", price: "$7.00" },
        { name: "French Baguette", price: "$4.50" },
        { name: "Ciabatta", price: "$5.00" },
        { name: "Whole Wheat Loaf", price: "$6.50" },
        { name: "Brioche Loaf", price: "$8.00" },
        { name: "Dinner Rolls (6 pcs)", price: "$5.00" },
      ],
    },
    {
      name: "Pastries",
      items: [
        { name: "Butter Croissant", price: "$4.50" },
        { name: "Almond Croissant", price: "$5.50" },
        { name: "Chocolate Danish", price: "$4.00" },
        { name: "Apple Turnover", price: "$4.00" },
        { name: "Cinnamon Roll", price: "$4.50" },
        { name: "Blueberry Scone", price: "$3.50" },
        { name: "Cheese Danish", price: "$4.00" },
      ],
    },
    {
      name: "Cakes & Desserts",
      items: [
        { name: "Slice of Carrot Cake", price: "$6.00" },
        { name: "NY Cheesecake Slice", price: "$6.50" },
        { name: "Chocolate Brownie", price: "$3.50" },
        { name: "Lemon Bar", price: "$3.00" },
        { name: "Tiramisu Cup", price: "$5.50" },
        { name: "Custom Cake (whole)", price: "from $35" },
      ],
    },
    {
      name: "Savory & Drinks",
      items: [
        { name: "Chicken Hand Pie", price: "$5.50" },
        { name: "Sausage Roll", price: "$5.00" },
        { name: "Ham & Cheese Croissant", price: "$6.00" },
        { name: "Quiche (slice)", price: "$5.50" },
        { name: "Drip Coffee", price: "$2.50" },
        { name: "Latte", price: "$4.50" },
        { name: "Fresh Orange Juice", price: "$4.00" },
      ],
    },
  ],

  orderDoordashUrl: "#",
  orderPhoneUrl: "tel:9165550220",
};

export default siteContent;
