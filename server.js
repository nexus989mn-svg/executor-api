const express = require("express");

require("./events");

const browser = require("./browser");
const taskEngine = require("./taskEngine");

const app = express();

app.use(express.json({
    limit: "100mb"
}));

app.get("/health", async (req, res) => {

    try {

        await browser.start();

        res.json({
            success: true,
            status: "online",
            browser: true
        });

    } catch (e) {

        res.status(500).json({
            success: false,
            status: "offline",
            error: e.message
        });

    }

});

app.post("/execute", async (req, res) => {

    try {

        const result = await taskEngine.run(req.body);

        return res.json(result);

    } catch (e) {

        console.error(e);

        res.status(500).json({
            success: false,
            error: e.message
        });

    }

});

(async () => {

    try {

        await browser.start();

        console.log("==================================");
        console.log("      NEXUS EXECUTOR ONLINE");
        console.log("==================================");

        app.listen(3000, () => {
            console.log("API ouvindo na porta 3000");
        });

    } catch (e) {

        console.error("Falha ao iniciar Executor:");
        console.error(e);

        process.exit(1);

    }

})();
