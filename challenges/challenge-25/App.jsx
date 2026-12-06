import { lazy, Suspense } from "react";

// import Dashboard from "./Dashboard.jsx";
const Dashboard = lazy(() => import("./Dashboard.jsx"));

const App = () => {
    return (
        <Suspense fallback={<p>Loading...</p>}>
            <Dashboard />
        </Suspense>
    );
};

export default App;
