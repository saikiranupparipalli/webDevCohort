import Chaicard from "../Components/Chaicard.tsx";
import Counter from "../Components/Counter.tsx";
import ChaiList from "../Components/ChaiList.tsx";

import "./App.css";

function App() {
  return (
    <>
      <div>
        <h1>Hello from ts...</h1>
        <Chaicard name="masala" price={25} isSpecial={false} />
        <Counter />
      </div>

      <div>
        <ChaiList items={[{id: 1, name: "Ginger chai", price: 50}]} />
      </div>
    </>
  );
}

export default App;
