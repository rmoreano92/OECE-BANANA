// DNI, CE, CUI, RUC
export type TipoDocumento = 'DNI' | 'CE' | 'CUI' | 'RUC';

export const TIPOS_DOCUMENTO = {
    DNI: 'DNI',
    CE: 'CE',
    CUI: 'CUI',
    RUC: 'RUC'
}

export const LONGITUD_MAXIMA_DOCUMENTO = {
    DNI: 8,
    CE: 15,
    CUI: 15,
    RUC: 11,
}

export const LONGITUD_MINIMA_DOCUMENTO = {
    DNI: 8,
    CE: 11,
    CUI: 11,
    RUC: 11,
}