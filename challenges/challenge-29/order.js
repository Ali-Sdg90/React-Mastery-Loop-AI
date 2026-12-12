// console.log("A");

setTimeout(() => {
    console.log("B");

    queueMicrotask(() => {
        console.log("C");
    });
}, 0);

async function run() {
    // console.log("D");

    await {
        then(resolve) {
            // console.log("E");
            resolve();

            queueMicrotask(() => {
                console.log("F");
            });
        },
    };

    // console.log("G");??

    await 0;

    console.log("H");
}

run();

Promise.resolve()
    .then(() => {
        // console.log("I");

        queueMicrotask(() => {
            console.log("J");
        });
    })
    .then(() => {
        console.log("K");
    });

queueMicrotask(() => {
    // console.log("L");

    Promise.resolve().then(() => {
        console.log("M");
    });
});

// console.log("N");
