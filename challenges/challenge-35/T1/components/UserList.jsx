import { useDispatch, useSelector } from "react-redux";
import { addUser, removeUser, users } from "../store/userDataSlice";
import { useEffect } from "react";

const UserList = () => {
    const dispatch = useDispatch();

    const favUsers = useSelector((state) => state.userData);

    const favChecker = (id) => {
        const isUserFav = favUsers.find((user) => user.id === id);

        if (isUserFav) {
            return true;
        } else {
            return false;
        }
    };

    useEffect(() => {
        console.log(favUsers);
    }, [favUsers]);

    return (
        <div>
            {users.map((user) => (
                <div key={user.id}>
                    {Object.entries(user).map(([key, value]) => (
                        <div key={key}>
                            {key}: {value}
                        </div>
                    ))}
                    <button
                        onClick={() =>
                            favChecker(user.id)
                                ? dispatch(removeUser(user.id))
                                : dispatch(addUser(user.id))
                        }
                    >
                        {favChecker(user.id) ? "remove from Fav" : "Add to fav"}
                    </button>
                    <hr />
                </div>
            ))}
        </div>
    );
};

export default UserList;
