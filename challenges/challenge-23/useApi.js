import { useState, useRef, useEffect, useCallback } from "react";
import { apiReq } from "./apiReq";

export const useApi = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const controllerRef = useRef(null);

    const execute = useCallback(async (url, options = {}) => {
        controllerRef.current?.abort();

        const controller = new AbortController();
        controllerRef.current = controller;

        setLoading(true);
        setError(null);

        try {
            const result = await apiReq(url, {
                ...options,
                signal: controller.signal,
            });

            if (controllerRef.current !== controller) return;

            setData(result);
        } catch (error) {
            if (controllerRef.current !== controller) return;

            if (error.name !== "AbortError") {
                setError(error.message);
            }
        } finally {
            if (controllerRef.current === controller) {
                controllerRef.current = null;
                setLoading(false);
            }
        }
    }, []);

    const abort = () => {
        controllerRef.current?.abort();
    };

    useEffect(() => {
        return () => {
            controllerRef.current?.abort();
            controllerRef.current = null;
        };
    }, []);

    return { data, loading, error, execute, abort };
};
