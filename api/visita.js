module.exports = async (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
    const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
    if (!url || !token) return res.status(500).json({ erro: "banco não conectado" });

    const redis = async (...comando) => {
        const resposta = await fetch(url, {
            method: "POST",
            headers: { Authorization: `Bearer ${token}` },
            body: JSON.stringify(comando)
        });
        const dados = await resposta.json();
        if (!resposta.ok || dados.error) throw new Error(dados.error || "falha no banco");
        return dados.result;
    };

    try {
        const id = String(req.query.id || "");
        // SADD só guarda cada identificador uma vez
        if (/^[a-z0-9-]{8,64}$/i.test(id)) await redis("SADD", "natal-dispositivos", id);
        res.status(200).json({ total: await redis("SCARD", "natal-dispositivos") });
    } catch (error) {
        console.error(error);
        res.status(500).json({ erro: "erro no banco" });
    }
};