
export interface Movements {
    tipo: string;
    fecha: string;
    cantidad: number;
}
export interface Goal {
    id: string,
    categoria: string,
    descripcion: string,
    cantidadMeta: number,
    movimientos: Movements[]
}