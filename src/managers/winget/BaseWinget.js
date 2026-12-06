class BaseWinget {
    constructor(name) {
        this.name = name;
    }

    async execute() {
        throw new Error(`execute() method is not implemented for ${this.name}`);
    }
}

export default BaseWinget;