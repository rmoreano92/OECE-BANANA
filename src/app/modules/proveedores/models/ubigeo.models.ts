export interface ApiStatus {
  code: number;
  status: string;
  message: string;
}

export interface ApiResponse<T> {
  status: ApiStatus;
  data: T;
}

export interface UbigeoItem {
  cod: string;
  nombre: string;
}
