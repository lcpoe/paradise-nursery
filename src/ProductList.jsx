
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice.jsx';

const plantImage = (name) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(name)}`;

const plantsArray = [
  {
    category: 'Air-Purifying Plants',
    plants: [
      {
        id: 1,
        name: 'Snake Plant',
        price: 15,
        description: 'A hardy indoor plant with upright leaves.',
        image: plantImage('Sansevieria trifasciata.jpg'),
      },
      {
        id: 2,
        name: 'Spider Plant',
        price: 12,
        description: 'An adaptable plant with arching green leaves.',
        image: plantImage('Chlorophytum comosum.jpg'),
      },
      {
        id: 3,
        name: 'Peace Lily',
        price: 20,
        description: 'An elegant plant with beautiful white flowers.',
        image: plantImage('Spathiphyllum wallisii.jpg'),
      },
      {
        id: 4,
        name: 'Boston Fern',
        price: 18,
        description: 'A lush fern with graceful green foliage.',
        image: plantImage('Helecho de Boston (Nephrolepis exaltata).jpg'),
      },
      {
        id: 5,
        name: 'Rubber Plant',
        price: 25,
        description: 'Features large, glossy, deep-green leaves.',
        image: plantImage('Ficus elastica.jpg'),
      },
      {
        id: 6,
        name: 'Areca Palm',
        price: 30,
        description: 'A tropical palm that brightens indoor spaces.',
        image: plantImage('Dypsis lutescens.jpg'),
      },
    ],
  },
  {
    category: 'Aromatic Plants',
    plants: [
      {
        id: 7,
        name: 'Lavender',
        price: 15,
        description: 'Known for its fragrant purple flowers.',
        image: plantImage('Lavandula angustifolia.jpg'),
      },
      {
        id: 8,
        name: 'Rosemary',
        price: 12,
        description: 'A fragrant herb perfect for cooking.',
        image: plantImage('Rosmarinus officinalis.jpg'),
      },
      {
        id: 9,
        name: 'Mint',
        price: 10,
        description: 'A refreshing herb with aromatic leaves.',
        image: plantImage('Mentha spicata.jpg'),
      },
      {
        id: 10,
        name: 'Jasmine',
        price: 22,
        description: 'Produces delicate and sweet-smelling flowers.',
        image: plantImage('Jasminum sambac.jpg'),
      },
      {
        id: 11,
        name: 'Basil',
        price: 10,
        description: 'A popular culinary herb with fragrant foliage.',
        image: plantImage('Ocimum basilicum.jpg'),
      },
      {
        id: 12,
        name: 'Lemon Balm',
        price: 14,
        description: 'A pleasant herb with a fresh lemon scent.',
        image: plantImage('Melissa officinalis.jpg'),
      },
    ],
  },
  {
    category: 'Succulents',
    plants: [
      {
        id: 13,
        name: 'Echeveria',
        price: 12,
        description: 'A compact succulent with rosette-shaped leaves.',
        image: plantImage('Echeveria elegans.jpg'),
      },
      {
        id: 14,
        name: 'Jade Plant',
        price: 18,
        description: 'A classic succulent with thick, rounded leaves.',
        image: plantImage('Crassula ovata.jpg'),
      },
      {
        id: 15,
        name: 'Zebra Plant',
        price: 14,
        description: 'A small succulent with striking white stripes.',
        image: plantImage('Haworthia attenuata.jpg'),
      },
      {
        id: 16,
        name: "Burro's Tail",
        price: 20,
        description: 'A trailing succulent ideal for hanging pots.',
        image: plantImage('Sedum morganianum.jpg'),
      },
      {
        id: 17,
        name: 'String of Pearls',
        price: 22,
        description: 'A trailing plant with pearl-shaped leaves.',
        image: plantImage('Senecio rowleyanus.jpg'),
      },
      {
        id: 18,
        name: 'Panda Plant',
        price: 16,
        description: 'A charming succulent with soft, fuzzy leaves.',
        image: plantImage('Kalanchoe tomentosa.jpg'),
      },
    ],
  },
];

function ProductList() {
  const dispatch = useDispatch();

  const cartItems = useSelector(
    (state) => state.cart.items
  );

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const handleImageError = (event) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src =
      'https://placehold.co/400x300/D8F3DC/1B4332?text=Plant';
  };

  return (
    <div className="product-list">
      <h1>Explore Our Plant Collection</h1>

      {plantsArray.map((category) => (
        <section
          className="category-section"
          key={category.category}
        >
          <h2 className="category-title">
            {category.category}
          </h2>

          <div className="product-grid">
            {category.plants.map((plant) => {
              const isAdded = cartItems.some(
                (item) => item.id === plant.id
              );

              return (
                <div
                  className="product-card"
                  key={plant.id}
                >
                  <img
                    className="product-image"
                    src={plant.image}
                    alt={plant.name}
                    loading="lazy"
                    onError={handleImageError}
                  />

                  <h3>{plant.name}</h3>

                  <p className="product-description">
                    {plant.description}
                  </p>

                  <p className="product-price">
                    ${plant.price.toFixed(2)}
                  </p>

                  <button
                    className="add-to-cart-button"
                    onClick={() => handleAddToCart(plant)}
                    disabled={isAdded}
                  >
                    {isAdded
                      ? 'Added to Cart'
                      : 'Add to Cart'}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

export default ProductList;
