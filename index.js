import express from "express";
import client from "prom-client";

const PORT = process.env.PORT || 5000;

const app = express();
app.use(express.json());

const collectDefaultMetrics = client.collectDefaultMetrics;
collectDefaultMetrics({ timeout: 5000 });

app.get('/', (req, res) => {
    res.send('Node.js monitoring in kubernetes using prometheus and grafana!');
});

app.get("/metrics", async (req, res) => {
    res.set("Content-Type", client.register.contentType);
    res.end(await client.register.metrics());
})

// app.listen(PORT, () => {
//     console.log(` App listening on port ${PORT}`);
// });

app.listen(PORT, '0.0.0.0', () => {
    console.log(`App listening on port ${PORT}`);
});
