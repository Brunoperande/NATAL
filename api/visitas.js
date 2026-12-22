module.exports = async (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    // remove aspas e espaços colados por engano
    const limpar = v => (v || "").trim().replace(/^["']+|["']+$/g, "").trim();
    const url = limpar(process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL);
    const token = limpar(process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN);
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
        // só devolve o código do erro, nunca o token nem a URL
        const texto = String(error.message);
        const motivo = (texto.match(/WRONGPASS|NOPERM|NOAUTH|Unauthorized/i) || [])[0]
            || (!url.startsWith("https://") ? "URL sem https://" : "falha na conexão ou nos valores");
        res.status(500).json({ erro: "erro no banco", motivo });
    }
};