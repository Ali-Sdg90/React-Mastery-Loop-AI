import { useSelector } from "react-redux";

const Header = () => {
    const favUser = useSelector((state) => state.userData);

    return <div>Amount: {favUser.length}</div>;
};

export default Header;
