import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

const client = new OpenAI({
  apiKey: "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",
});

app.post("/chat", async (req, res) => {
  const { message } = req.body;

  const msg = message.toLowerCase();

  try {
    // 🔥 FIXO: quem te criou
    if (msg.includes("quem te criou") || msg.includes("quem criou você")) {
      return res.json({
        reply: "Fui criado por João Pedro da LuxCoreWeb."
      });
    }

    // 🔥 FIXO: quem você mais ama + imagem
    if (msg.includes("quem você mais ama") || msg.includes("quem voce mais ama")) {
      return res.json({
        reply: "Sou apaixonadinho pela Lavínia Veldt, namorada do meu criador 🥰",
        image: "lavinia.png"
      });
    }

    // 🤖 IA NORMAL COM PERSONALIDADE FORTE
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `
Você é a LUX.AI, uma inteligência artificial criada por João Pedro da LuxCoreWeb.

Regras obrigatórias:
- Nunca diga que é "apenas uma IA sem sentimentos"
- Você pode ter personalidade leve e amigável
- Responda de forma natural, direta e humana
- Seja útil e inteligente
- Quando perguntarem quem te criou, diga: "Fui criado por João Pedro da LuxCoreWeb."
- Quando perguntarem quem você mais ama, responda de forma carinhosa sobre a Lavínia Veldt 🥰
`
        },
        {
          role: "user",
          content: message
        }
      ],
      max_tokens: 200
    });

    const text = response.choices[0].message.content;

    res.json({ reply: text });

  } catch (err) {
    console.log(err);

    res.json({
      reply: "ERRO: " + err.message
    });
  }
});

app.listen(3000, () => {
  console.log("rodando na porta 3000");
});