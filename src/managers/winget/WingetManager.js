import wingets from "./wingets/index.js";

class WingetManager {
    constructor() {
        this.wingets = {};

        Object.entries(wingets).forEach(([name, WingetClass]) => {
            this.wingets[name] = new WingetClass();
        });
    }

    async getWinget(wingetName, req) {
        const winget = this.wingets[wingetName];

        if (!winget) {
            throw new Error(`Winget '${wingetName}' not found`);
        }

        return await winget.execute(req);
    }
}

export default new WingetManager();