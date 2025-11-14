import React from 'react';

const HistoryScreen = ({ history, setIsMainScreen }) => (
  <div className="history-screen">
    <h2>📜 Lịch sử Nước uống</h2>
    <button className="back-button" onClick={() => setIsMainScreen(true)}>
      Quay lại
    </button>
    
    {history.length === 0 ? (
      <p>Chưa có lịch sử nước uống.</p>
    ) : (
      <ul className="history-list">
        {history.map((item, index) => (
          <li key={index}>
            <strong>{item.time}</strong>: +{item.amount} ml
          </li>
        ))}
      </ul>
    )}
  </div>
);

export default HistoryScreen;