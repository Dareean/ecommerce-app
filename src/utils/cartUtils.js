const CART_KEY = "shopping_cart";

// Get cart dari localStorage
export const getCart = () => {
  try {
    const cart = localStorage.getItem(CART_KEY);
    return cart ? JSON.parse(cart) : [];
  } catch (error) {
    console.error("Error getting cart:", error);
    return [];
  }
};

// Save cart ke localStorage
const saveCart = (cart) => {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    // Trigger custom event untuk update UI
    window.dispatchEvent(new Event("cartUpdated"));
  } catch (error) {
    console.error("Error saving cart:", error);
  }
};

// Add item to cart
export const addToCart = (product, quantity = 1) => {
  const cart = getCart();

  // Check if product already in cart
  const existingItemIndex = cart.findIndex((item) => item.id === product.id);

  if (existingItemIndex > -1) {
    // Update quantity if already exists
    cart[existingItemIndex].quantity += quantity;
  } else {
    // Add new item
    cart.push({ ...product, quantity });
  }

  saveCart(cart);
  return cart;
};

// Remove item from cart
export const removeFromCart = (productId) => {
  const cart = getCart();
  const updatedCart = cart.filter((item) => item.id !== productId);
  saveCart(updatedCart);
  return updatedCart;
};

// Update quantity
export const updateQuantity = (productId, newQuantity) => {
  if (newQuantity <= 0) {
    return removeFromCart(productId);
  }

  const cart = getCart();
  const updatedCart = cart.map((item) =>
    item.id === productId ? { ...item, quantity: newQuantity } : item
  );
  saveCart(updatedCart);
  return updatedCart;
};

// Get total price
export const getTotalPrice = (cart = null) => {
  const cartItems = cart || getCart();
  let total = 0;
  for (let i = 0; i < cartItems.length; i++) {
    total += cartItems[i].price * cartItems[i].quantity;
  }
  return total;
};

// Clear cart
export const clearCart = () => {
  saveCart([]);
  return [];
};

// Get cart item count
export const getCartItemCount = () => {
  const cart = getCart();
  let total = 0;
  for (let i = 0; i < cart.length; i++) {
    total += cart[i].quantity;
  }
  return total;
};