export interface Api {
  login(username: string, password: string): Promise<string | null>
  getCurrentUser(): Promise<string | null>
  logout(): Promise<void>
}
