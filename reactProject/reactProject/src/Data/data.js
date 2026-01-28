// data/foodData.js
const foodData = [
  {
  id: 2,
  name: "Double Cheeseburger",
  category: "Burgers",
  description: "Two beef patties with double cheese, lettuce, tomato, pickles, and special sauce.",
  price: '5,000',
  image: "https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg"
},
{
  id: 3,
  name: "Bacon Deluxe",
  category: "Burgers",
  description: "Beef patty with crispy bacon, American cheese, onion, and BBQ sauce.",
  price: '4,000',
  image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
},
{
  id: 4,
  name: "Spicy Chicken Burger",
  category: "Burgers",
  description: "Crispy spicy chicken fillet with lettuce, mayo, and jalapeños.",
  price: '3,000',
  image: "https://images.pexels.com/photos/1633578/pexels-photo-1633578.jpeg"
},
{
  id: 5,
  name: "Fried Chicken Bucket",
  category: "Chicken",
  description: "8 pieces of crispy fried chicken with your choice of dipping sauces.",
  price: '10,000',
  image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f"
},
{
  id: 6,
  name: "Hot Wings",
  category: "Chicken",
  description: "10 pieces of spicy buffalo wings with celery sticks and blue cheese dip.",
  price: '2,000',
  image: "https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg"
},
{
  id: 7,
  name: "Chicken Tenders",
  category: "Chicken",
  description: "5 crispy chicken tenders served with honey mustard and BBQ sauce.",
  price: '2,500',
  image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f"
},
{
  id: 8,
  name: "Loaded Cheese Fries",
  category: "Sides",
  description: "Crispy fries topped with melted cheese, bacon bits, and green onions.",
  price: '1,500',
  image: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5"
},
{
  id: 9,
  name: "Onion Rings",
  category: "Sides",
  description: "Crispy battered onion rings served with ranch dipping sauce.",
  price: '2,200',
  image: "https://plus.unsplash.com/premium_photo-1683121324272-90f4b4084ac9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8b25pb24lMjByaW5nc3xlbnwwfHwwfHx8MA%3D%3D"
},
{
  id: 10,
  name: "Nachos Grande",
  category: "Sides",
  description: "Tortilla chips with cheese, jalapeños, ground beef, salsa, and sour cream.",
  price: '5,000',
  image: "https://media.istockphoto.com/id/465003484/photo/nachos-grande.webp?a=1&b=1&s=612x612&w=0&k=20&c=Bi5zryBOUCy0CPAk9SAcTipP1Ooe0M18e12K6ytC874="
},
{
  id: 14,
  name: "Grilled Chicken Wrap",
  category: "Sandwiches",
  description: "Grilled chicken strips with lettuce, tomato, and ranch in a soft tortilla.",
  price: '4,000',
  image: "https://images.pexels.com/photos/2983101/pexels-photo-2983101.jpeg"
},
{
  id: 15,
  name: "Club Sandwich",
  category: "Sandwiches",
  description: "Triple-decker with turkey, bacon, lettuce, tomato, and mayo.",
  price: '3,000',
  image: "https://images.pexels.com/photos/2983101/pexels-photo-2983101.jpeg"
},
{
  id: 16,
  name: "Fish Fillet Sandwich",
  category: "Sandwiches",
  description: "Crispy fish fillet with tartar sauce and lettuce on a sesame seed bun.",
  price: '2,000',
  image: "https://images.pexels.com/photos/2983101/pexels-photo-2983101.jpeg"
},
{
  id: 17,
  name: "Chocolate Milkshake",
  category: "Desserts",
  description: "Thick chocolate milkshake topped with whipped cream and chocolate syrup.",
  price: '5,000',
  image: "https://images.pexels.com/photos/3727250/pexels-photo-3727250.jpeg"
},
{
  id: 18,
  name: "Apple Pie",
  category: "Desserts",
  description: "Warm apple pie with cinnamon filling and flaky crust.",
  price: '10,000',
  image: "https://plus.unsplash.com/premium_photo-1694336203192-c9e7f2891b95?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8YXBwbGUlMjBwaWV8ZW58MHx8MHx8fDA%3D"
},
{
  id: 19,
  name: "Soft Serve Cone",
  category: "Desserts",
  description: "Vanilla soft serve ice cream in a crispy cone.",
  price: '3,000',
  image: "https://images.unsplash.com/photo-1691431619953-06a2c4220cfe?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHZhbmlsbGElMjBpY2UlMjBjcmVhbXxlbnwwfHwwfHx8MA%3D%3D"
},
{
  id: 20,
  name: "Cola Float",
  category: "Drinks",
  description: "Classic cola with a scoop of vanilla ice cream.",
  price: '1,000',
  image: "https://images.unsplash.com/photo-1633983053996-ea3b277afbe5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y29sYSUyMGZsb2F0fGVufDB8fDB8fHww"
},
{
  id: 21,
  name: "Iced Coffee",
  category: "Drinks",
  description: "Chilled coffee with milk and sugar syrup.",
  price: '2,000',
  image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGNvZmZlZXxlbnwwfHwwfHx8MA%3D%3D"
},
{
  id: 22,
  name: "Fresh Lemonade",
  category: "Drinks",
  description: "Homemade lemonade with fresh lemons and mint.",
  price: '3,000',
  image: "https://images.unsplash.com/photo-1651993737201-6a93d0b5c6a4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGZyZXNoJTIwbGVtb25hZGV8ZW58MHx8MHx8fDA%3D"
},
{
  id: 23,
  name: "Classic Combo",
  category: "Combos",
  description: "Cheeseburger, fries, and a medium drink.",
  price: '12,000',
  image: "https://images.unsplash.com/photo-1734988353291-9ac67fa5997b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Q2xhc3NpYyUyMENvbWJvfGVufDB8fDB8fHww"
},
{
  id: 24,
  name: "Chicken Combo",
  category: "Combos",
  description: "Spicy chicken burger, onion rings, and a milkshake.",
  price: '9,000',
  image: "https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg"
},
{
  id: 25,
  name: "Family Pack",
  category: "Combos",
  description: "4 burgers, large fries, 8 chicken wings, and 4 drinks.",
  price: '15,000',
  image: "https://images.pexels.com/photos/1600711/pexels-photo-1600711.jpeg"
}
];

export default foodData;