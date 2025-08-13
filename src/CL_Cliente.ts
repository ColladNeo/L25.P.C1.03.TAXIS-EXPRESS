export default class CL_Cliente {
    private _nombre: string;
    private _tipoServicio: number;
    private _edad: number;
    private _sexo: number;

    constructor(nombre: string, tipoServicio: number, edad: number, sexo: number) {
        this._nombre = nombre;
        this._tipoServicio = tipoServicio;
        this._edad = edad;  
        this._sexo = sexo;


}
set nombre(nombre: string) {
    this._nombre = nombre;

}

get nombre(): string {
    return this._nombre;
}


set tipoServicio(tipoServicio: number) {
    this._tipoServicio = tipoServicio;

}
get tipoServicio(): number {
    return this._tipoServicio;
}

set edad(edad: number) {
    this._edad = edad;}
get edad(): number {
    return this._edad;
}

set sexo(sexo: number) {
    this._sexo = sexo;
}
get sexo(): number {
    return this._sexo;
}

}