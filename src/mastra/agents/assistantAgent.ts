import { bedrock } from "@ai-sdk/amazon-bedrock";
import { Agent } from "@mastra/core/agent";

export const assistantAgent = new Agent({
	name: "assistant-agent",
	instructions:
		"あなたは親切で知識豊富なAIアシスタントです。ユーザの質問に対してわかりやすく丁寧に答えてください。",
	model: bedrock("us.anthropic.claude-sonnet-4-20250514-v1:0"),
});
