import { useEffect, useState } from "react";

const App = () => {
    const [user, setUser] = useState({
        name: "Ali",
        age: 25,
        address: {
            city: "Tehran",
            country: "Iran",
        },
    });

    const [products, setProducts] = useState([
        { id: 1, name: "Keyboard", price: 80 },
        { id: 2, name: "Mouse", price: 40 },
        { id: 3, name: "Monitor", price: 250 },
    ]);

    useEffect(() => {
        console.log("User >>", user);
        console.log("products >>", products);
    }, [user, products]);

    const changeCity = () => {
        setUser((prev) => {
            return {
                ...prev,
                address: {
                    ...prev.address,
                    city: "Vienna",
                },
            };
        });
    };

    const deleteID2 = () => {
        setProducts((prev) => {
            return prev.filter((item) => item.id !== 2);
        });
    };

    // const changeValue = () => {
    //     setProducts((prev) => {
    //         return prev.map((item) => {
    //             if (item.id === 2) {
    //                 item.price = 300;
    //             }
    //             return item;
    //         });
    //     });
    // };

    const changeValue = () => {
        setProducts((prev) => {
            return prev.map((item) => {
                if (item.id === 3) {
                    return {
                        ...item,
                        price: 300,
                    };
                }
                return item;
            });
        });
    };

    const sortItems = () => {
        setProducts((prev) => {
            return prev.toSorted((a, b) => a.price - b.price);
        });
    };

    return (
        <>
            <button onClick={changeCity}>change to "Vienna"</button>
            <button onClick={deleteID2}>Delete id === 2</button>
            <button onClick={changeValue}>3 to 300</button>
            <button onClick={sortItems}>sortItems</button>
        </>
    );
};

export default App;
