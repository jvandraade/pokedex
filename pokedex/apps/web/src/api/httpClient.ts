const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5250";

export class ApiRequestError extends Error {
    status: number;

    constructor(message: string, status: number) {
        super(message);
        this.name = "ApiRequestError";
        this.status = status;
    }
}

export async function apiGet<T>(path: string, params?: Record<string, string>): Promise<T> {
    const url = new URL(path, API_BASE_URL);
    if (params) {
        Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value));
    }

    let response: Response;

    try {
        response = await fetch(url.toString());
    } catch {
        throw new ApiRequestError("Não foi possível conectar à API. Verifique se o back-end está rodando.", 0);
    }

    if (!response.ok) {
        let message = "Erro inesperado ao buscar dados.";
        try {
            const body = await response.json();
            if (body?.message) message = body.message;
        } catch {
            // resposta sem corpo JSON
        }
        throw new ApiRequestError(message, response.status);
    }

    return response.json() as Promise<T>;
}