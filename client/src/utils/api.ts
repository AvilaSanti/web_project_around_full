import type { ApiOptions, UserData, CardData } from "../types/types.ts";

export class Api {
  private _baseUrl: string;
  private _headers: HeadersInit; 

  constructor(options: ApiOptions) {
    this._baseUrl = options.baseUrl;
    this._headers = options.headers;
  }

  private _checkResponse<T>(res: Response): Promise<T> {
    if (res.ok) {
      return res.json() as Promise<T>;
    }
    return Promise.reject(`Error: ${res.status}`);
  }

  async getUserInfo(): Promise<UserData> {
    const res = await fetch(`${this._baseUrl}/users/me`, {
      method: "GET",
      headers: this._headers
    });
    return this._checkResponse<UserData>(res);
  }

  async getInitialCards(): Promise<CardData[]> {
    const res = await fetch(`${this._baseUrl}/cards`, {
      method: "GET",
      headers: this._headers
    });
    return this._checkResponse<CardData[]>(res);
  }

  async updateUserInfo(data: Pick<UserData, 'name' | 'about'>): Promise<UserData> {
    const res = await fetch(`${this._baseUrl}/users/me`, {
      method: "PATCH",
      headers: this._headers,
      body: JSON.stringify({ name: data.name, about: data.about })
    });
    return this._checkResponse<UserData>(res);
  }

  async addNewCard(name: string, link: string): Promise<CardData> {
    const res = await fetch(`${this._baseUrl}/cards`, {
      method: "POST",
      headers: this._headers,
      body: JSON.stringify({ name, link })
    });
    return this._checkResponse<CardData>(res);
  }

  async deleteCard(cardId: string): Promise<{ message: string }> {
    const res = await fetch(`${this._baseUrl}/cards/${cardId}`, {
      method: "DELETE",
      headers: this._headers
    });
    return this._checkResponse<{ message: string }>(res);
  }

    async changeLikeStatus(cardId: string, isLiked: boolean): Promise<CardData> {
    const res = await fetch(`${this._baseUrl}/cards/${cardId}/likes`, {
      method: isLiked ? "DELETE" : "PUT",
      headers: this._headers
    });
    return this._checkResponse<CardData>(res);
  }

  async updateAvatar(avatarUrl: string): Promise<UserData> {
    const res = await fetch(`${this._baseUrl}/users/me/avatar`, {
      method: "PATCH",
      headers: this._headers,
      body: JSON.stringify({ avatar: avatarUrl })
    });
    return this._checkResponse<UserData>(res);
  }

  setHeaders(token: string){
    this._headers = { ...this._headers, Authorization: `Bearer ${token}`};
  }
}

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";
const api = new Api({
  baseUrl: API_URL,
  headers: {
    "Content-Type": "application/json"
  }
});

export default api;