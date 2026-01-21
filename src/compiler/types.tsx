export interface User {
  firstname: string
  lastname: string
  email: string
  password?: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterPayload extends User {}

export interface Response {
    data: object
    status: string
    message: string
}

export type ChangeEvent = React.ChangeEvent<HTMLInputElement>
