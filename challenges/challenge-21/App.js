const URL = "https://dummyjson.com/posts?limit=5&delay=5000";

const loadPosts = async () => {
    const controller = new AbortController();

    const timer = setTimeout(() => {
        controller.abort();
    }, 2000);

    try {
        const response = await fetch(URL, {
            signal: controller.signal,
        });

        if (!response.ok) {
            throw new Error(`Http Error ${response.status}`);
        }

        const data = await response.json();

        console.log(data?.posts?.[0]?.title);
    } catch (error) {
        if (controller.signal.aborted) {
            console.error("ABORTED");
        } else {
            console.error(error);
        }
    } finally {
        clearTimeout(timer);
    }
};

document.querySelector(".btn").addEventListener("click", () => {
    console.log("hi");
});

loadPosts();
