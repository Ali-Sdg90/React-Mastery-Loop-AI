export const apiReq = async (
    url,
    { method = "GET", headers, body, signal, timeout = 5000 } = {},
) => {
    const timeoutSignal = AbortSignal.timeout(timeout);

    const combinedSignal = signal
        ? AbortSignal.any([signal, timeoutSignal])
        : timeoutSignal;

    const response = await fetch(url, {
        method,
        signal: combinedSignal,
        headers: {
            ...(body !== undefined && {
                "Content-Type": "application/json",
            }),
            ...headers,
        },
        body: body !== undefined ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    return response.status === 204 ? null : await response.json();
};
