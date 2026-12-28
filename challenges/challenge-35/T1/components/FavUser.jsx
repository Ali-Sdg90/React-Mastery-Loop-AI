import { useSelector } from "react-redux";

const FavUser = () => {
    const favUser = useSelector((state) => state.userData);
    return (
        <div>
            <h3>Favorites:</h3>

            {favUser.length === 0 && <h4>No Favorite.</h4>}

            {favUser.map((user) => (
                <div key={user.id}>
                    {Object.entries(user).map(([key, value]) => (
                        <div key={key}>
                            {key}: {value}
                        </div>
                    ))}
                    <hr />
                </div>
            ))}
        </div>
    );
};

export default FavUser;
