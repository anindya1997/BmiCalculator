
import { useLocation, useNavigate } from 'react-router-dom';

function BmiResultPage() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return (
      <div style={{ padding: '2rem' }}>
        <h2>No data provided.</h2>
        <button onClick={() => navigate('/')}>Go Back</button>
      </div>
    );
  }

  const { weight, height } = state;
  const bmi = (weight / (height * height)).toFixed(2);
  const bmiPrime = (bmi / 25).toFixed(2);

  let category = '';
  if (bmi < 18.5) category = 'Your BMI Is low And You Are UnderWeight';
  else if (bmi < 24.9) category = 'Your BMI Is Normal';
  else if (bmi < 29.9) category = 'Your BMI Is High And You Are OverWeight';
  else category = 'Obese';

  return (
    <div style={{ padding: '2rem' }}>
      <h2>BMI Result</h2>
      <p><strong>Weight:</strong> {weight} kg</p>
      <p><strong>Height:</strong> {height} m</p>
      <hr />
      <p><strong>Your BMI is:</strong> {bmi}</p>
       <p><strong>Your BMIPrime is:</strong> {bmiPrime}</p>
      <p><strong>Category:</strong> {category}</p>
      <br />
      <button onClick={() => navigate('/')}>Calculate Again</button>
    </div>
  );
}

export default BmiResultPage;




