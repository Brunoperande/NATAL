module.exports = async (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
    const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
    if (!url || !token) return res.status(500).send("banco não conectado");

    try {
        const resposta = await fetch(`${url}/incr/visitas-natal`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        const { result } = await resposta.json();
        if (!resposta.ok || result === undefined) throw new Error("falha no banco");
        res.status(200).send(String(result));
    } catch (error) {
        console.error(error);
        res.status(500).send("erro no banco");
    }
};