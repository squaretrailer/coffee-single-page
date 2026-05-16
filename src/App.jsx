import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useCallback } from 'react';
import Header from './components/layout/Header';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Coffee from './pages/Coffee';
import AdminModal from './components/AdminModal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  const handleProductAdded = useCallback(() => {
    setRefreshTrigger(prev => prev + 1);
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Header openModal={openModal} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop refreshTrigger={refreshTrigger} />} />
          <Route path="/product/:id" element={<Coffee />} />
        </Routes>
        {isModalOpen && <AdminModal closeModal={closeModal} onProductAdded={handleProductAdded} />}
      </div>
    </Router>
  );
}

export default App;