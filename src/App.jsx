
import { Routes, Route } from 'react-router-dom';
import BmiInputPage from './components/home/input';
import BmiResultPage from './components/result/result';

function App() {
  return (
    <Routes>
      <Route path="/" element={<BmiInputPage />} />
      <Route path="/result" element={<BmiResultPage />} />
    </Routes>
  );
}

export default App;



