import { Provider } from "react-redux";
import { store } from "./store/store";
import Header from "./components/Header";
import UserList from "./components/UserList";
import FavUser from "./components/FavUser";

const App = () => {
    return (
        <Provider store={store}>
            <Header />
            <hr/>
            <UserList/>
            <hr/>
            <FavUser/>
        </Provider>
    );
};

export default App;
