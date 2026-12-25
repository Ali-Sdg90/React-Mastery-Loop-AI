import { useEffect, useState } from "react";

const App3 = () => {
    const [formData, setFormData] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        console.log(formData);
    }, [formData]);

    const updateForm = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => {
            return {
                ...prev,
                [name]: value,
            };
        });
    };

    const submitHandler = async (e) => {
        e.preventDefault();

        console.log("SUBMIT");

        setIsLoading(true);
        setError(null);

        try {
            const response = await fetch("/api/login", {
                method: "POST",
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                throw new Error(`Error with status ${response.status}`);
            }

            const data = await response.json();

            console.log(data);
        } catch (error) {
            console.error(error.message);
            setError(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div>
            <form onSubmit={submitHandler}>
                <label>
                    Email:
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={updateForm}
                    />
                </label>

                <label>
                    <input
                        type="password"
                        name="password"
                        minLength={8}
                        value={formData.password}
                        onChange={updateForm}
                    />
                </label>

                <button disabled={isLoading} type="submit">
                    Submit
                </button>
            </form>

            {error && <div>Error: {error}</div>}
        </div>
    );
};

export default App3;
