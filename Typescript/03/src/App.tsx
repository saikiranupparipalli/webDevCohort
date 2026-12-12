import "./App.css";
import { Form } from "../Components/form.tsx";
function App() {
  return (
    <>
      <div>
        <h2>Hello from ts..</h2>
      </div>
      {/* form */}
      <Form onSubmit={(order) => console.log(order.name, order.email)} />
    </>
  );
}

export default App;
