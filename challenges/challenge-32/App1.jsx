import { useState } from "react";

const initialForm = {
    name: "",
    price: "",
    quantity: "",
    category: "",
    inStock: false,
};

const App = () => {
    const [formData, setFormData] = useState(initialForm);
    const [products, setProducts] = useState([]);
    const [error, setError] = useState({});

    const submitForm = (e) => {
        e.preventDefault();

        console.log("SUBMIT");
        console.log("formData", formData);

        if (Object.keys(error).length > 0) {
            console.log("WE HAVE AN ERROR!");

            return;
        }

        const newProduct = {
            id: crypto.randomUUID(),
            ...formData,
            price: +formData.price,
            quantity: +formData.quantity,
        };

        console.log(newProduct);

        setProducts((prev) => {
            return [...prev, newProduct];
        });

        setFormData(initialForm);
        setError({});
    };

    const handleFormChange = (e) => {
        const { name, value, type, checked } = e.target;

        if (name === "name") {
            setError((prev) => {
                const updatedErrors = { ...prev };

                if (value.trim().length < 8) {
                    updatedErrors[name] = "Name must be at least 8 characters";
                } else {
                    delete updatedErrors[name];
                }

                return updatedErrors;
            });
        }

        setFormData((prev) => {
            return {
                ...prev,
                [name]: type === "checkbox" ? checked : value,
            };
        });
    };

    return (
        <div>
            <form onSubmit={(e) => submitForm(e)}>
                <label>
                    <div>Product name</div>
                    <input
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => handleFormChange(e)}
                    />
                    {error.name && <div>{error.name}</div>}
                </label>

                <div>
                    <label>
                        <div>Price</div>
                        <input
                            name="price"
                            type="number"
                            value={formData.price}
                            onChange={(e) => handleFormChange(e)}
                        />
                    </label>
                    <label>
                        <div>Quantity</div>
                        <input
                            name="quantity"
                            type="number"
                            value={formData.quantity}
                            onChange={(e) => handleFormChange(e)}
                        />
                    </label>
                </div>

                <label>
                    <div>Category</div>
                    <select
                        name="category"
                        value={formData.category}
                        onChange={(e) => handleFormChange(e)}
                    >
                        <option value="">Select</option>
                        <option value="electronics">electronics</option>
                        <option value="Clothing">Clothing</option>
                        <option value="Books">Books</option>
                    </select>
                </label>

                <label>
                    <div>In Stock</div>
                    <input
                        name="inStock"
                        type="checkbox"
                        checked={formData.inStock}
                        onChange={(e) => handleFormChange(e)}
                    />
                </label>

                <button type="submit">Add Product</button>
                <button
                    type="reset"
                    onClick={() => {
                        setFormData(initialForm);
                        setError({});
                    }}
                >
                    Reset Form
                </button>
            </form>

            <div>Products: {products.length}</div>

            {products.length > 0 ? (
                products.map((product, index) => (
                    <div key={product.id}>
                        {index}.{" "}
                        {Object.entries(product).map(([key, value]) => (
                            <div key={key}>
                                {key} : {value.toString()}
                            </div>
                        ))}
                        <hr />
                    </div>
                ))
            ) : (
                <div>Nothing Here</div>
            )}
        </div>
    );
};

export default App;
