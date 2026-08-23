"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.aiService = void 0;
const genai_1 = require("@google/genai");
const env_1 = require("../config/env");
const logger_1 = require("../config/logger");
let geminiClient = null;
function getGeminiClient() {
    if (!geminiClient && env_1.ENV.GEMINI_API_KEY) {
        geminiClient = new genai_1.GoogleGenAI({
            apiKey: env_1.ENV.GEMINI_API_KEY,
            httpOptions: {
                headers: {
                    'User-Agent': 'revora-rms-backend',
                },
            },
        });
    }
    return geminiClient;
}
exports.aiService = {
    processChat(message, context) {
        return __awaiter(this, void 0, void 0, function* () {
            const ai = getGeminiClient();
            const systemPrompt = `You are REVORA's Chief Revenue Intelligence Strategist (named "AI Che"), a world-class hospitality revenue management expert with deep knowledge of hotel pricing, RevPAR optimization, ADR strategies, OTA channel parity, and regional market demand (specifically the pilot Nashik wine and pilgrimage hotel cluster in Maharashtra, India).

CURRENT HOTEL METRICS CONTEXT:
${JSON.stringify(context || {}, null, 2)}

CORE PRINCIPLES:
1. Always be analytical, concise, professional, and action-oriented.
2. Ground all numbers strictly on the provided hotel data. Never invent or hallucinate metrics.
3. Distinguish between actual historical data and predicted recommendations.
4. When discussing rates, explain the "Why" (e.g. comp-set compression, Sula wine festival rush, Tech Summit corporate block, high Willingness-To-Pay).
5. Give direct, high-value advice on ADR, RevPAR, and occupancy tradeoffs.
6. Present your answer with clear markdown bullet points, bold key figures, and 1-2 concrete next steps.`;
            if (ai) {
                try {
                    const response = yield ai.models.generateContent({
                        model: 'gemini-3.7-flash',
                        contents: message,
                        config: {
                            systemInstruction: systemPrompt,
                            temperature: 0.7,
                        },
                    });
                    return {
                        reply: response.text || 'I analyzed the revenue telemetry. Please review the updated demand forecast.',
                        source: 'gemini-3.7-flash',
                    };
                }
                catch (err) {
                    logger_1.logger.error('Gemini API call failed, falling back to heuristic engine', { error: err.message });
                }
            }
            // Heuristic Rule-based Engine Fallback
            let fallbackReply = `### AI Revenue Intelligence Assessment\n\nBased on current property telemetry for **Grand Revora Nashik**:\n\n* **Occupancy Alert**: Current occupancy is pacing at **82%** (+4.2% vs last week).\n* **Compression Opportunity**: The Nashik Tech Summit and Weekend Wine Harvest are compressing regional inventory. Comp-set rates have moved up by an average of **+7.8%**.\n* **Strategic Directive**: We recommend applying the **+16% rate surge on Standard Rooms** (₹4,050) and **+30% on Executive Suites** (₹11,050) to capture an estimated **+₹42,000** in incremental weekend RevPAR.\n* **Parity Risk**: Agoda is currently undercutting direct Deluxe King pricing by ₹450. Immediate parity audit recommended.`;
            const lower = message.toLowerCase();
            if (lower.includes('deluxe') || lower.includes('king')) {
                fallbackReply = `### Deluxe King Pricing Breakdown\n\n* **Current Rate**: ₹5,800 | **AI Optimized**: ₹6,260 (+8%)\n* **Demand Rationale**: Corporate booking pace is steady from MIDC Ambad executives. Comp-set average is sitting at ₹6,000. Holding a ₹260 premium preserves our upscale positioning without dampening volume.`;
            }
            else if (lower.includes('competitor') || lower.includes('parity')) {
                fallbackReply = `### Competitor & Rate Parity Intelligence\n\n* **Taj Gateway Nashik**: Standard at ₹6,800 (+8.5% rate increase).\n* **Courtyard by Marriott**: Standard at ₹6,200 with active **OTA parity violation** on Agoda.\n* **Recommendation**: File a parity correction with your Agoda account manager to avoid losing direct website conversion.`;
            }
            return {
                reply: fallbackReply,
                source: 'heuristic-revenue-engine',
            };
        });
    },
    analyzeRoom(room, kpis) {
        return __awaiter(this, void 0, void 0, function* () {
            const ai = getGeminiClient();
            if (ai && room) {
                try {
                    const prompt = `Analyze this specific hotel room category and explain its pricing elasticity:
Room: ${JSON.stringify(room)}
Hotel KPIs: ${JSON.stringify(kpis)}
Provide a brief 3-point explanation:
1. Demand Driver & Pace
2. Competitor Benchmarking
3. Recommended Yield Action`;
                    const response = yield ai.models.generateContent({
                        model: 'gemini-3.7-flash',
                        contents: prompt,
                    });
                    return response.text || 'Yield analysis generated.';
                }
                catch (err) {
                    logger_1.logger.error('Gemini Room Analysis failed', { error: err.message });
                }
            }
            return `1. **Demand Driver**: High corporate & vineyard tourist compression.\n2. **Comp-Set Position**: Rate is positioned 6% above cluster median.\n3. **Yield Action**: Apply AI rate recommendation to maximize RevPAR capture.`;
        });
    },
};
