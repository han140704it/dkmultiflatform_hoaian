import React from 'react';
const MainScreen = ({ totalWater, addWater, setIsMainScreen }) => (
  <div className="main-screen">
    <h1>💧 Theo dõi Nước uống</h1>
    <p className="total-display">
      Đã uống: <strong>{totalWater} ml</strong>
    </p>

    <h2>Thêm nhanh:</h2>
    <div className="quick-buttons">
      <button onClick={() => addWater(100)}>+100ml</button>
      <button onClick={() => addWater(200)}>+200ml</button>
      <button onClick={() => addWater(300)}>+300ml</button>
    </div>
    <button className="history-button" onClick={() => setIsMainScreen(false)}>
      Xem Lịch sử
    </button>
  </div>
);

export default MainScreen;