
import React, { useEffect, useState } from 'react';

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const savedOrders = JSON.parse(
      localStorage.getItem('allinone-orders') || '[]'
    );

    setOrders(savedOrders);
  }, []);

  const formatDate = (date) => {
    if (!date) return 'Date unavailable';

    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  if (orders.length === 0) {
    return (
      <section className="orders-page">
        <h2>My Orders</h2>

        <div className="empty-orders">
          <h3>No Orders Yet!</h3>
          <p>
            You haven't placed any orders yet.
            Start shopping and your orders will appear here.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="orders-page">
      <h2>My Orders</h2>

      <div className="orders-list">
        {orders.map((order, index) => (
          <div className="order-card" key={order.orderId || index}>

            <div className="order-header">
              <div>
                <h3>Order #{order.orderId}</h3>
                <p>Placed on: {formatDate(order.orderDate)}</p>
              </div>

              <span className="order-status">
                {order.status || 'Order Placed'}
              </span>
            </div>

            <div className="order-products">
              <h4>Order Items</h4>

              {order.items?.map((item, itemIndex) => (
                <div
                  className="order-product"
                  key={item.id || itemIndex}
                >
                  <div>
                    <strong>{item.name}</strong>
                    <p>Quantity: {item.quantity}</p>
                  </div>

                  <span>
                    ₹{(
                      Number(item.price || 0) *
                      Number(item.quantity || 0)
                    ).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>

            <div className="order-total">
              <strong>Total Amount</strong>
              <strong>
                ₹{Number(order.totalAmount || 0).toLocaleString('en-IN')}
              </strong>
            </div>

            {order.customer && (
              <div className="order-address">
                <h4>Delivery Address</h4>

                <p>{order.customer.fullName}</p>
                <p>{order.customer.phone}</p>
                <p>{order.customer.address}</p>
                <p>
                  {order.customer.city}, {order.customer.state} -{' '}
                  {order.customer.pincode}
                </p>
              </div>
            )}

          </div>
        ))}
      </div>
    </section>
  );
}

export default Orders;
