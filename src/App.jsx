import React, { useState, useEffect } from 'react';
import { Preferences } from '@capacitor/preferences';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import './App.css';

// 1. IMPORT CÁC COMPONENT CON
import MainScreen from './pages/MainScreen';
import HistoryScreen from './pages/HistoryScreen';

// Khóa lưu trữ
const STORAGE_KEY = 'waterDrankToday';
const HISTORY_KEY = 'waterHistory';

function App() {
  const [totalWater, setTotalWater] = useState(0);
  const [history, setHistory] = useState([]);
  const [isMainScreen, setIsMainScreen] = useState(true);
  useEffect(() => {
    const loadData = async () => {
      try {
        const { value: storedWater } = await Preferences.get({ key: STORAGE_KEY });
        setTotalWater(storedWater ? parseInt(storedWater, 10) : 0);
        
        const { value: storedHistory } = await Preferences.get({ key: HISTORY_KEY });
        setHistory(storedHistory ? JSON.parse(storedHistory) : []);
      } catch (e) {
        console.error('Error loading data', e);
      }
    };
    loadData();
  }, []);
  const saveWaterData = async (newTotalWater, newHistory) => {
    try {
      await Preferences.set({ key: STORAGE_KEY, value: newTotalWater.toString() });
      await Preferences.set({ key: HISTORY_KEY, value: JSON.stringify(newHistory) });
    } catch (e) {
      console.error('Error saving data to Preferences', e);
    }
  };
  const addWater = async (amount) => {
    const newTotal = totalWater + amount;
    const newHistoryEntry = {
      time: new Date().toLocaleTimeString('vi-VN'),
      amount: amount,
    };
    
    const newHistory = [newHistoryEntry, ...history]; 

    setTotalWater(newTotal);
    setHistory(newHistory);
    
    await saveWaterData(newTotal, newHistory);

    try {
      await Haptics.impact({ style: ImpactStyle.Light });
    } catch (e) {
      print('Error triggering haptics', e);
    }
  };

  return (
    <div className="app-container">
      {isMainScreen ? (
        <MainScreen 
          totalWater={totalWater} 
          addWater={addWater} 
          setIsMainScreen={setIsMainScreen} 
        />
      ) : (
        <HistoryScreen 
          history={history} 
          setIsMainScreen={setIsMainScreen} 
        />
      )}
    </div>
  );
}

export default App;