export interface EstadoApi {
  code: number | string;
  status: string;
  message?: string;
}

export interface IRespuestaApi<T> {
  status: EstadoApi;
  data: T;
}
