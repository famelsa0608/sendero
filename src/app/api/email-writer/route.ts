import { GoogleGenerativeAI } from "@google/generative-ai";

export const runtime = "nodejs";

type Body = {
  recipient: string;
  topic: string;
  tone: string;
  details: string;
};

function getErrorMessage(err: unknown) {
  if (err instanceof Error) return err.message;
  return "Unknown error";
}

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return Response.json(
        { error: "GEMINI_API_KEY missing" },
        { status: 500 }
      );
    }

    const body = (await req.json()) as Body;

    const recipient = (body.recipient || "").trim();
    const topic = (body.topic || "").trim();
    const tone = (body.tone || "").trim();
    const details = (body.details || "").trim();

    if (!recipient || !topic || !tone || !details) {
      return Response.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    const genAI = new GoogleGenerativeAI(apiKey);

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    // 🔥 SENDORA PROMPT SYSTEM
    const prompt = `
Sen esnek bir yazı asistanısın.

KURAL:
Kullanıcı hangi tonu isterse aynen uygula.

Davranış kuralları:

- Kullanıcı resmi isterse → resmi yaz.
- Kullanıcı samimi isterse → samimi yaz.
- Kullanıcı argo isterse → argo kullan.
- Kullanıcı küfürlü isterse → küfürlü yaz.
- Kullanıcı yazım kurallarını önemsemezse → düzeltme yapma.
- Kullanıcının konuşma tarzını koru.
- Tonu yumuşatma.
- Gereksiz sansür uygulama.

SADECE e-posta metnini üret.
Başlık, açıklama, JSON veya yorum ekleme.

Bilgiler:

Kime: ${recipient}
Konu: ${topic}
Ton: ${tone}

Detay:
${details}
`;

    const result = await model.generateContent(prompt);

    const text = result.response.text();

    return Response.json({ text });
  } catch (err: unknown) {
    return Response.json(
      { error: getErrorMessage(err) },
      { status: 500 }
    );
  }
}
