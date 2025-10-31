import { Counter } from './features/counter/Counter';
import { Provider } from 'react-redux';
import { store } from './app/store';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <div className="App">
        <Counter />
      </div>
    </Provider>
  );
}

export default App;
