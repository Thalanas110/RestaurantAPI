export class ApiError extends Error {
  constructor(message, status = 500, payload = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.payload = payload;
  }
}

export class ApiClient {
  constructor(baseUrl) {
    this.baseUrl = baseUrl.replace(/\/+$/, "");
  }

  async get(path, options = {}) {
    return this.request("GET", path, options);
  }

  async post(path, body, options = {}) {
    return this.request("POST", path, { ...options, body });
  }

  async put(path, body, options = {}) {
    return this.request("PUT", path, { ...options, body });
  }

  async patch(path, body, options = {}) {
    return this.request("PATCH", path, { ...options, body });
  }

  async delete(path, options = {}) {
    return this.request("DELETE", path, options);
  }

  async request(method, path, options = {}) {
    const {
      query = null,
      body = null,
      headers = {},
      authToken = null,
    } = options;

    const url = this.#resolveUrl(path, query);
    const normalizedHeaders = {
      Accept: "application/json",
      ...headers,
    };

    const requestInit = {
      method,
      headers: normalizedHeaders,
      cache: "no-store",
    };

    if (authToken) {
      normalizedHeaders.Authorization = `Bearer ${authToken}`;
    }

    if (body !== null && body !== undefined) {
      normalizedHeaders["Content-Type"] = "application/json";
      requestInit.body = JSON.stringify(body);
    }

    let response;
    try {
      response = await fetch(url, requestInit);
    } catch (error) {
      throw new ApiError("Unable to reach backend API.", 0, { cause: error });
    }

    const payload = await response.json().catch(() => null);
    if (!response.ok) {
      throw new ApiError(
        payload?.message || `Request failed with status ${response.status}.`,
        response.status,
        payload
      );
    }

    if (payload?.success === false) {
      throw new ApiError(payload.message || "API request failed.", response.status, payload);
    }

    return {
      message: payload?.message || "OK",
      data: payload?.data ?? null,
      payload,
    };
  }

  #resolveUrl(path, query) {
    const normalizedPath = path.startsWith("/") ? path : `/${path}`;
    const url = new URL(`${this.baseUrl}${normalizedPath}`);

    if (query && typeof query === "object") {
      for (const [key, value] of Object.entries(query)) {
        if (value === null || value === undefined || value === "") {
          continue;
        }
        url.searchParams.set(key, String(value));
      }
    }

    return url.toString();
  }
}
