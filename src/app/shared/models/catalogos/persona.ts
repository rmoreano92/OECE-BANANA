export interface IPersona {
    prenombres: string;
    primerApellido: string;
    segundoApellido: string;
}

export interface IPersonaJuridica {
    ruc: string;
    razonSocial: string;
    esActivo: boolean;
    esHabido: boolean;
}