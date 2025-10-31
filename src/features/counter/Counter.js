import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { decrement, increment, incrementByAmount, selectCount } from './counterSlice';
import './Counter.css';

export function Counter() {
  const count = useSelector(selectCount);
  const dispatch = useDispatch();

  return (
    <div className="counter-container">
      <h2>Redux Counter</h2>
      <div className="counter-display">
        <button 
          className="counter-button" 
          aria-label="Decrement value"
          onClick={() => dispatch(decrement())}
        >
          -
        </button>
        <span className="counter-value">{count}</span>
        <button
          className="counter-button"
          aria-label="Increment value"
          onClick={() => dispatch(increment())}
        >
          +
        </button>
      </div>
      <div className="counter-actions">
      </div>
    </div>
  );
}
