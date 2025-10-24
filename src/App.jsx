import Display from './components/Display';
import BtnsContainer from './components/BtnsContainer';
import styles from './App.module.css'
import { useState } from 'react';

function App() {
  const [calVal, setCalVal] = useState(" ");
  const onBtnClick = (buttonText) => {
    if (buttonText === 'C') {
      setCalVal("");
    } else if (buttonText === '=') {
      const result = eval(calVal);
      setCalVal(result);
    } else {
      let newVal = calVal + buttonText;
      setCalVal(newVal);

    }
  }

  return (
    <>
    <h2>r CALCULATOR</h2>
      <div className={styles.calculator}>
        <Display displayVal={calVal}></Display>
        <BtnsContainer onBtnClick={onBtnClick}></BtnsContainer>
      </div >
      <h4>'**' means 'power' <br /> '%' means 'modulus'</h4>
    </>
  );
}

export default App;
