const URL = "https://dummyjson.com/posts?limit=5&delay=3000";

let controller = null;
let latestReq = 0;

const loadPosts = async (reqId) => {
    controller?.abort();
    controller = new AbortController();

    try {
        const response = await fetch(URL, {
            signal: controller.signal,
        });

        if (reqId !== latestReq) {
            console.log("SKIPPED");
            return;
        }

        if (!response.ok) {
            throw new Error(`Http Error ${response.status}`);
        }

        const data = await response.json();

        console.log(data?.posts?.[0]?.title);
    } catch (error) {
        if (reqId !== latestReq) {
            console.log("SKIPPED");
            return;
        }

        if (controller.signal.aborted) {
            console.error("ABORTED");
        } else {
            console.error(error);
        }
    } finally {
        console.log("END");
    }
};

document.querySelector(".btn-cancel").addEventListener("click", () => {
    controller.abort();
});

document.querySelector(".btn-fetch").addEventListener("click", () => {
    loadPosts(++latestReq);
});

loadPosts(latestReq);
