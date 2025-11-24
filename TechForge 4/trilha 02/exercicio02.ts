export class Livro {
    public lido: boolean = false;

    constructor(
        public titulo: string,
        public autor: string,
        public paginas: number
    ) {}

    marcarComoLido() {
        this.lido = true;
    }
}
