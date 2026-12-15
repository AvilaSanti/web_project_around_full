export type PopupConfig = {
  title: string;
  children: React.ReactNode;
  id?: string;
  isImageOnly?: boolean;
};

export interface ApiOptions {
  baseUrl: string;
  headers: HeadersInit;
}

export interface UserData {
  _id: string;
  name: string;
  about: string;
  avatar: string;
  email: string;
}

export interface CardData {
  _id: string;
  name: string;
  link: string;
  owner: string;
  createdAt: string;
  isLiked: boolean;
}

export interface CurrentUserContextType {
  currentUser: UserData | null;
  handleUpdateUser: (data: Pick<UserData, 'name' | 'about'>) => Promise<void>;
  handleUpdateAvatar: (avatarUrl: string) => Promise<void>;
  handleAddPlaceSubmit: (name: string, link: string) => Promise<void>;
}

