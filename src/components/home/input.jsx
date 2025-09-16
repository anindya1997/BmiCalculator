

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import "./input.css";

function BmiInputPage() {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const navigate = useNavigate();

  const handleSubmit = () => {
    const w = parseFloat(weight);
    const h = parseFloat(height);

    if (!w || !h || w <= 0 || h <= 0) {
      alert("Please enter valid weight and height.");
      return;
    }

    // Navigate and pass the values
    navigate('/result', {
      state: {
        weight: w,
        height: h
      }
    });
  };

  return (
    <div className='bminput' style={{ padding: '2rem' }}>
      <h2>BMI Calculator</h2>
      <label >Enter The Weight</label>
      <input
        type="number"
        placeholder="Weight in kg"
        value={weight}
        onChange={e => setWeight(e.target.value)}
      /><br /><br />
      <label >Enter The Height</label>
      <input
        type="number"
        placeholder="Height in meters (e.g. 1.75)"
        value={height}
        onChange={e => setHeight(e.target.value)}
      /><br /><br />
      <button onClick={handleSubmit}>Calculate BMI</button>
    </div>
  );
}

export default BmiInputPage;

