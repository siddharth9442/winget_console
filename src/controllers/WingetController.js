import WingetManager from "../managers/winget/WingetManager.js";

class WingetController {
    async getWinget(req, res) {
        try {
            const { wingetName } = req.params;

            const result = await WingetManager.getWinget(
                wingetName,
                req
            );

            return res.status(200).json({
                success: true,
                data: result,
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: error.message,
            });
        }
    }
}

export default new WingetController();