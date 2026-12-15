import { Provider } from "react-redux";
import Calculator from "./component/Calculator";
import Reset from "./component/Reset";
import { store } from "./store/store";

const App = () => {
    return (
        <Provider store={store}>
            <Calculator />
            <Reset />
        </Provider>
    );
};

export default App;
