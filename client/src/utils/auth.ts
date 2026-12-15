const AUTH_URL = "https://se-register-api.en.tripleten-services.com/v1";

type RegisterResponse = {
    "data": {
        email: string,
        _id: string;
    };
};

type GetUserResponse = {
    data: {
        email: string;
        _id: string;
    };
};

type LoginResponse = {
    token: string;
}

type UserData = {
  email: string;
  _id: string;
};

async function authRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
    const res = await fetch(`${AUTH_URL}${path}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers,
        },
    });
    if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || error.message || "Error de autenticación");
    }
    return res.json() as Promise<T>;
};

export async function getCurrentUser(
       token: string
) : Promise<UserData> {
   const { data } =  await authRequest<GetUserResponse>("/users/me", {
        headers: { Authorization: `Bearer ${token}` },
    });
    return data;
};

export async function login(
    email: string,
    password: string,
) : Promise<string> {
    const  { token } = await authRequest<LoginResponse>("/signin", {
        method: "POST",
        body: JSON.stringify({ email, password }),
    });
    return token;
};

export async function register(
    email: string,
    password: string,
): Promise<UserData> {
    const { data } = await authRequest<RegisterResponse>("/signup", {
        method: "POST",
        body: JSON.stringify( { email, password}),
    });
    return data;
};

