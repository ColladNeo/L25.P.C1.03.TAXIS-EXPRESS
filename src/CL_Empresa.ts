import CL_Cliente from "./CL_Cliente.js";


export default class CL_Empresa {
    private _cntMujeresMayoresEdad: number;
    private _menorEdadMujer: number;
    private _acEdadClientes: number;
    private _cntClientes: number;

    constructor() {
        this._cntMujeresMayoresEdad = 0;
        this._menorEdadMujer = 99999;
        this._acEdadClientes = 0;
        this._cntClientes = 0;

    }

    procesarCliente(c: CL_Cliente): void {
        this._acEdadClientes += c.edad;
        this._cntClientes++;
        if (c.sexo == 2  && c.edad >= 18){
            this._cntMujeresMayoresEdad ++;
        }
        if(c.sexo == 2 && c.edad < this._menorEdadMujer){
            this._menorEdadMujer = c.edad;
        }
        
    }
CantidadMujeresMayoresEdad(): number {
        return this._cntMujeresMayoresEdad;
    }

MujerMasJoven(): number {
        return this._menorEdadMujer;
    }
PromedioEdadClientes(): number {
    if(this._cntClientes == 0){
        return 0;
    }
    else {
        return this._acEdadClientes / this._cntClientes;
    }
}
}









