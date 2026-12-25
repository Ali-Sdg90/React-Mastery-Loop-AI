export const updateData = (id, city) => {
    // eslint-disable-next-line no-undef
    setUsers((prev) => {
        return prev.map((item) => {
            if (item.id === id) {
                return {
                    ...item,
                    address: { ...item.address, city: city },
                };
            } else {
                return item;
            }
        });
    });
};
