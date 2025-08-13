export default class CL_Empresa {
    constructor() {
        this._cntMujeresMayoresEdad = 0;
        this._menorEdadMujer = 99999;
        this._acEdadClientes = 0;
        this._cntClientes = 0;
    }
    procesarCliente(c) {
        this._acEdadClientes += c.edad;
        this._cntClientes++;
        if (c.sexo == 2 && c.edad >= 18) {
            this._cntMujeresMayoresEdad++;
        }
        if (c.sexo == 2 && c.edad < this._menorEdadMujer) {
            this._menorEdadMujer = c.edad;
        }
    }
    CantidadMujeresMayoresEdad() {
        return this._cntMujeresMayoresEdad;
    }
    MujerMasJoven() {
        return this._menorEdadMujer;
    }
    PromedioEdadClientes() {
        if (this._cntClientes == 0) {
            return 0;
        }
        else {
            return this._acEdadClientes / this._cntClientes;
        }
    }
}
