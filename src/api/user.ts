import { request } from "./request";

interface User {
  id: number;
  name: string;
}

export function getUser(id: number) {
  return request<User>(`/user/${id}`);
}

export function getUsers() {
  return request<User[]>("/users");
}
