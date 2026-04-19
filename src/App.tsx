import { useState } from 'react';
import { MyButton } from './Button';
import { MyCounter } from './Counter';
import './App.css';

export default function MyApp() {
  const [counter, setCounter] = useState(0);

  function incCount() {
    setCounter(counter + 1)
  }

  return (
    <>
      <h1>React Counter</h1>
      <MyButton onCustomClick={incCount}/>
      <MyCounter counter={counter}/>
    </>
  )
}