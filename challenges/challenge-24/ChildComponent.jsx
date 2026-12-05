import { memo } from "react";

const ChildComponent = () => {
    return <div>im child</div>;
};

export default memo(ChildComponent);
