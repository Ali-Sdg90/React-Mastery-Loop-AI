import { memo } from "react";

const Child = ({ getData }) => {
    console.log("CHILD RENDER");

    return (
        <>
            <button onClick={getData}>Fetch again</button>
            <ol>
                <li>Ali</li>
                <li>Saba</li>
                <li>Parisa</li>
            </ol>
        </>
    );
};

export default memo(Child);
