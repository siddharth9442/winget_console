import BaseWinget from "../BaseWinget.js";

class HomeServiceWinget extends BaseWinget {
    constructor() {
        super("homeService");
    }

    async execute(req) {
        const { action } = req.query;

        switch (action) {
            case "list":
                return await this.list();

            case "details":
                return await this.details(req);

            default:
                throw new Error(`Invalid action '${action}'`);
        }
    }

    async list() {
        return {
            message: "Home service list"
        };
    }

    async details(req) {
        return {
            message: "Home service details",
            id: req.query.id
        };
    }
}

export default HomeServiceWinget;