
import React, { useState } from 'react';

function Cart({ items, onRemove, onUpdateQuantity }) {
  const [showCheckout, setShowCheckout] = useState(false);

  const [customerDetails, setCustomerDetails] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: '',
    pincode: ''
  });

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);

  const totalAmount = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const deliveryCharge = totalAmount >= 500 ? 0 : 40;
  const finalAmount = totalAmount + deliveryCharge;

  function handleInputChange(event) {
    const { name, value } = event.target;

    setCustomerDetails((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  function handlePlaceOrder(event) {
    event.preventDefault();

    const newOrder = {
      orderId: `AIM${Date.now()}`,
      customer: customerDetails,
      items: items.map((item) => ({ ...item })),
      subtotal: totalAmount,
      deliveryCharge,
      totalAmount: finalAmount,
      orderDate: new Date().toLocaleString(),
      status: 'Order Placed'
    };

    try {
      const existingOrders = JSON.parse(
        localStorage.getItem('allinone-orders') || '[]'
      );

      if (!Array.isArray(existingOrders)) {
        throw new Error('Invalid order data');
      }

      const updatedOrders = [newOrder, ...existingOrders];

      localStorage.setItem(
        'allinone-orders',
        JSON.stringify(updatedOrders)
      );

      setPlacedOrder(newOrder);
      setOrderPlaced(true);
    } catch (error) {
      console.error('Unable to place order:', error);
      alert('Unable to place your order. Please try again.');
    }
  }

  if (orderPlaced) {
    return (
      <section className="cart-page order-success">

        <h2>Order Placed Successfully!</h2>

        <p>Thank you for shopping with All-in-One Mart.</p>

        <h3>Order ID: {placedOrder.orderId}</h3>

        <p>Total Amount: ₹{placedOrder.totalAmount}</p>

        <p>Status: {placedOrder.status}</p>

      </section>
    );
  }

  return (
    <section className="cart-page">

      <h2>My Shopping Cart 🛒</h2>

      {items.length === 0 ? (

        <p>Your cart is empty. Start shopping!</p>

      ) : (
        <>
          {!showCheckout ? (

            <>
              {items.map((item) => (

                <div className="cart-item" key={item.id}>

                  <div className="cart-product-image">
                    {item.image}
                  </div>

                  <div className="cart-details">

                    <h3>{item.name}</h3>

                    <p>Price: ₹{item.price}</p>

                    <div className="quantity-controls">

                      <button
                        onClick={() =>
                          onUpdateQuantity(
                            item.id,
                            item.quantity - 1
                          )
                        }
                        disabled={item.quantity <= 1}
                      >
                        -
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() =>
                          onUpdateQuantity(
                            item.id,
                            item.quantity + 1
                          )
                        }
                      >
                        +
                      </button>

                    </div>

                    <button
                      className="remove-btn"
                      onClick={() => onRemove(item.id)}
                    >
                      Remove
                    </button>

                  </div>

                  <strong>
                    ₹{item.price * item.quantity}
                  </strong>

                </div>

              ))}

              <div className="cart-summary">

                <h3>Subtotal: ₹{totalAmount}</h3>

                <h3>
                  Delivery: {deliveryCharge === 0
                    ? 'FREE'
                    : `₹${deliveryCharge}`}
                </h3>

                <h2>Total Amount: ₹{finalAmount}</h2>

                <button
                  type="button"
                  onClick={() => setShowCheckout(true)}
                >
                  Proceed to Checkout
                </button>

              </div>
            </>

          ) : (

            <div className="checkout-page">

              <h2>Delivery Details</h2>

              <form onSubmit={handlePlaceOrder}>

                <label>Full Name</label>

                <input
                  type="text"
                  name="fullName"
                  value={customerDetails.fullName}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                  required
                />

                <label>Phone Number</label>

                <input
                  type="tel"
                  name="phone"
                  value={customerDetails.phone}
                  onChange={handleInputChange}
                  placeholder="Enter 10-digit mobile number"
                  pattern="[6-9][0-9]{9}"
                  required
                />

                <label>Email Address</label>

                <input
                  type="email"
                  name="email"
                  value={customerDetails.email}
                  onChange={handleInputChange}
                  placeholder="Enter your email"
                  required
                />

                <label>Delivery Address</label>

                <textarea
                  name="address"
                  value={customerDetails.address}
                  onChange={handleInputChange}
                  placeholder="House number, street and area"
                  rows="3"
                  required
                />

                <label>City</label>

                <input
                  type="text"
                  name="city"
                  value={customerDetails.city}
                  onChange={handleInputChange}
                  placeholder="Enter city"
                  required
                />

                <label>State</label>

                <input
                  type="text"
                  name="state"
                  value={customerDetails.state}
                  onChange={handleInputChange}
                  placeholder="Enter state"
                  required
                />

                <label>PIN Code</label>

                <input
                  type="text"
                  name="pincode"
                  value={customerDetails.pincode}
                  onChange={handleInputChange}
                  placeholder="Enter 6-digit PIN code"
                  pattern="[0-9]{6}"
                  required
                />

                <div className="checkout-summary">

                  <h3>Order Summary</h3>

                  <p>Subtotal: ₹{totalAmount}</p>

                  <p>
                    Delivery Charge: {deliveryCharge === 0
                      ? 'FREE'
                      : `₹${deliveryCharge}`}
                  </p>

                  <h2>Payable Amount: ₹{finalAmount}</h2>

                </div>

                <button type="submit">
                  Place Order
                </button>

                <button
                  type="button"
                  onClick={() => setShowCheckout(false)}
                >
                  Back to Cart
                </button>

              </form>

            </div>

          )}
        </>
      )}

    </section>
  );
}

export default Cart;
