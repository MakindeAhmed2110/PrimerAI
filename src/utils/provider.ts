import {
    customProvider,
    extractReasoningMiddleware,
    wrapLanguageModel,
} from "ai";
import { createOpenAI } from "@ai-sdk/openai";

const openai = createOpenAI({
    apiKey: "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",
});

export const myProvider = customProvider({
    languageModels: {   
        "chat-model": openai("gpt-4o"),
        "chat-model-reasoning": wrapLanguageModel({
            model: openai("o3-mini"),
            middleware: extractReasoningMiddleware({ tagName: "think" }),
        }),
        "title-model": openai("gpt-3.5-turbo"),
        "artifact-model": openai("gpt-4"),
    },
    imageModels: {
        "small-model": openai.image("dall-e-3"),
    },
});