export class ContaBancaria {
    constructor(
        public titular: string,
        public saldo: number
    ) {}

    depositar(valor: number) {
        if (valor > 0) this.saldo += valor;
    }

    sacar(valor: number) {
        if (valor > 0 && valor <= this.saldo) this.saldo -= valor;
    }
}
