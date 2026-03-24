module.exports = {
  hello: (parent, { name }) => {
    if (name) {
      return `Hello there ${name}!`;
    }
    return `Hello there you!`;
  },

  products: async () => {
    const res = await fetch('http://localhost:4010/products');
    const data = await res.json();

    return data.results.map(product => ({
      ...product,
      price: parseFloat(product.price.replace(/[^0-9.]/g, ''))
    }));
  },

  product: async (_, { code }) => {
    const res = await fetch(`http://localhost:4010/product/${code}`);
    const data = await res.json();

    return {
      ...data,
      price: parseFloat(data.price.replace(/[^0-9.]/g, ''))
    };
  },
};