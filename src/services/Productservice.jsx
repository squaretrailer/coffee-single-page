const defaultStore = {
  store_info: [
    {
      id: 1,
      name: "Coffee R Us",
      description: "The go to store for coffee",
      phone_number: "555-5555"
    }
  ],
  coffee: [
    {
      id: 1,
      description: "Medium Roast, nutty flavor",
      name: "Vanilla bean",
      origin: "Columbia",
      price: 10.00
    },
    {
      id: 2,
      description: "Dark Roast, Rich flavor",
      name: "House Blend",
      origin: "Vietnam",
      price: 12.00
    }
  ]
};

const initializeData = () => {
  if (!localStorage.getItem('coffee_data')) {
    localStorage.setItem('coffee_data', JSON.stringify(defaultStore));
  }
};

export const getStoreInfo = async () => {
  initializeData();
  const data = JSON.parse(localStorage.getItem('coffee_data'));
  return data.store_info[0];
};

export const getProducts = async () => {
  initializeData();
  const data = JSON.parse(localStorage.getItem('coffee_data'));
  return data.coffee;
};

export const getProductById = async (id) => {
  const products = await getProducts();
  return products.find(p => p.id === id);
};

export const updateProduct = async (updatedProduct) => {
  initializeData();
  const fullData = JSON.parse(localStorage.getItem('coffee_data'));
  const index = fullData.coffee.findIndex(c => c.id === updatedProduct.id);
  if (index !== -1) fullData.coffee[index] = updatedProduct;
  localStorage.setItem('coffee_data', JSON.stringify(fullData));
  return updatedProduct;
};

export const addProduct = async (newProduct) => {
  initializeData();
  const fullData = JSON.parse(localStorage.getItem('coffee_data'));
  fullData.coffee.push(newProduct);
  localStorage.setItem('coffee_data', JSON.stringify(fullData));
  return newProduct;
};

export const deleteProduct = async (id) => {
  initializeData();
  const fullData = JSON.parse(localStorage.getItem('coffee_data'));
  fullData.coffee = fullData.coffee.filter(product => product.id !== id);
  localStorage.setItem('coffee_data', JSON.stringify(fullData));
  return id;
};