import { useQuery } from "@tanstack/react-query";

export const Users = () => {
    const query = useQuery({
        queryKey: ["users"],

        queryFn: async () => {
            const response = await fetch("https://dummyjson.com/users");

            if (!response.ok) {
                throw new Error("Failed to fetch users");
            }

            return response.json();
        },
    });

    console.log(query);

    return <div>Users</div>;
};
