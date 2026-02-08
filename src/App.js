import "./App.css";
import { Greeting } from "./components/Greeting";
import { Message } from "./components/Message";
import { Button } from "./components/Button";

function App() {
  function onButtonClick() {
    console.log("Ви натиснули кнопку!");
  }

  return (
    <div className="App">
      <Greeting name="Марія" />
      <Message text="Don't wait for the perfect moment. Take the moment and make it perfect ✹" />
      <Button onClick={onButtonClick} />
    </div>
  );
}

export default App;
