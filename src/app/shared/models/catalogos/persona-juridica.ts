export interface PersonaJuridicaResponse {
  status: {
    code: number;
    status: string;
    message: string;
  };
  data: PersonaJuridica;
}

export interface PersonaJuridica {
  uuIdPersonaJuri: string;
  razonSocial: string;
  numeroRuc: string;
  codDep: string | null;
  codDist: string | null;
  codProv: string | null;
  esActivo: boolean | null;
  esHabido: boolean | null;
  domicilioLegal: string | null;
}
