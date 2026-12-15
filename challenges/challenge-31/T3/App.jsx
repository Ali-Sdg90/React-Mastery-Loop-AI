import { Provider } from "react-redux";
import AddNewTask from "./component/AddNewTask";
import Tasks from "./component/Tasks";
import ClearTasks from "./component/ClearTasks";
import { store } from "./store/store";

const App = () => {
    return (
        <Provider store={store}>
            <AddNewTask />
            <Tasks />
            <ClearTasks />
        </Provider>
    );
};

export default App;
