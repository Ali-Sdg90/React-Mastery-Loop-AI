import ProductProvider from "./store/ProductProvider";
import Header from "./component/Header";
import ProductList from "./component/ProductList";
import Card from "./component/Card";

import style from "./App.module.scss";

const App = () => {
    return (
        <div className={style.container}>
            <h3>Shopping Site</h3>

            <ProductProvider>
                <Header />
                <ProductList />
                <Card />
            </ProductProvider>

            <h3 className={style.footer}>Footer</h3>
        </div>
    );
};

export default App;
