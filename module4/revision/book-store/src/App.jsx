import { Provider } from "react-redux";
import Body from "./components/Body.jsx";
import Header from "./components/Header.jsx";
import store from "./redux/store.js";

function App() {
  return (
    <Provider store={store}>
      <Header />
      <Body />
    </Provider>
  );
}

export default App;
