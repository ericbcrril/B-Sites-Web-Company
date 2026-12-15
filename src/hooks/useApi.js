import { useState, useCallback } from "react";
import { toast } from "sonner";

/**
 * Custom hook for API calls with automatic auth, retries, and error handling
 * @param {string} initialUrl - Initial URL (optional for lazy fetch)
 * @param {object} options - Configuration options
 * @returns {object} {data, loading, error, refetch, fetchData}
 */
const useApi = (initialUrl = null, options = {}) => {
  const {
    method = "GET",
    body = null,
    headers = {},
    retries = 3,
    retryDelay = 1000,
    showErrorToast = true,
    onSuccess = null,
    onError = null,
  } = options;

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Fetch data from API with auth and retry logic
   */
  const fetchData = useCallback(
    async (url = initialUrl) => {
      if (!url) {
        setError("No URL provided");
        return;
      }

      setLoading(true);
      setError(null);

      const getToken = () => localStorage.getItem("authToken");

      const makeRequest = async (attemptsLeft = retries) => {
        try {
          const token = getToken();
          const finalHeaders = {
            "Content-Type": "application/json",
            ...headers,
          };

          // Add auth token if available
          if (token) {
            finalHeaders.Authorization = `Bearer ${token}`;
          }

          const fetchOptions = {
            method,
            headers: finalHeaders,
          };

          // Add body for non-GET requests
          if (body && method !== "GET") {
            fetchOptions.body = JSON.stringify(body);
          }

          const response = await fetch(url, fetchOptions);

          // Handle 401 - Token expired or invalid
          if (response.status === 401) {
            localStorage.removeItem("authToken");
            const err = new Error("Sesión expirada. Por favor inicia sesión de nuevo.");
            setError(err.message);
            if (showErrorToast) {
              toast.error(err.message);
            }
            if (onError) {
              onError(err);
            }
            setLoading(false);
            return;
          }

          // Handle 403 - Forbidden
          if (response.status === 403) {
            const err = new Error("No tienes permisos para realizar esta acción.");
            setError(err.message);
            if (showErrorToast) {
              toast.error(err.message);
            }
            if (onError) {
              onError(err);
            }
            setLoading(false);
            return;
          }

          if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
          }

          // Try to parse JSON
          let responseData = null;
          const contentType = response.headers.get("content-type");
          if (contentType && contentType.includes("application/json")) {
            responseData = await response.json();
          }

          setData(responseData);
          if (onSuccess) {
            onSuccess(responseData);
          }
          setLoading(false);
          return responseData;
        } catch (err) {
          // Retry logic
          if (attemptsLeft > 0) {
            await new Promise((resolve) => setTimeout(resolve, retryDelay));
            return makeRequest(attemptsLeft - 1);
          }

          // All retries exhausted
          const errorMessage = err.message || "Error al procesar la solicitud";
          setError(errorMessage);
          if (showErrorToast) {
            toast.error(errorMessage);
          }
          if (onError) {
            onError(err);
          }
          setLoading(false);
        }
      };

      return makeRequest();
    },
    [initialUrl, method, body, headers, retries, retryDelay, showErrorToast, onSuccess, onError]
  );

  /**
   * Refetch using the initial or last provided URL
   */
  const refetch = useCallback(() => {
    return fetchData(initialUrl);
  }, [fetchData, initialUrl]);

  // Auto-fetch if initialUrl provided
  React.useEffect(() => {
    if (initialUrl) {
      fetchData(initialUrl);
    }
  }, [initialUrl, fetchData]);

  return {
    data,
    loading,
    error,
    fetchData,
    refetch,
  };
};

export default useApi;
