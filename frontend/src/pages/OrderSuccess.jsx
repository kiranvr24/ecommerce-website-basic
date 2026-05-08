import React from 'react';
import { useNavigate } from 'react-router-dom';

const OrderSuccess = () => {

  const navigate = useNavigate();

  return (
    <div
      style={{
        height: '80vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        color: 'white'
      }}
    >
      <div
        style={{
          fontSize: '80px',
          animation: 'pop 0.6s ease'
        }}
      >
        ✅
      </div>

      <h1 style={{ fontSize: '40px', marginTop: '10px' }}>
        Order Placed Successfully!
      </h1>

      <p style={{ marginTop: '10px', fontSize: '20px' }}>
        Thank you for shopping with ShopNest 🎉
      </p>

      <button
        onClick={() => navigate('/')}
        style={{
          marginTop: '25px',
          padding: '12px 25px',
          border: 'none',
          borderRadius: '10px',
          background: '#f97316',
          color: 'white',
          cursor: 'pointer',
          fontSize: '16px'
        }}
      >
        Continue Shopping
      </button>

      <style>
        {`
          @keyframes pop {
            0% {
              transform: scale(0);
            }
            100% {
              transform: scale(1);
            }
          }
        `}
      </style>
    </div>
  );
};

export default OrderSuccess;