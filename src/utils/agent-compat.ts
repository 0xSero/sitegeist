import type { Agent, AgentMessage, AgentState } from "@mariozechner/pi-agent-core";
import type { Model } from "@mariozechner/pi-ai";

/**
 * Sitegeist's side panel was written against the pre-0.65 pi-agent-core API.
 * Newer releases removed the Agent mutator methods and expose the same state
 * through `agent.state`. Use the legacy methods when present and fall back to
 * state so both generations of pi-mono work.
 */
interface LegacyAgent {
	setModel?: (model: Model<any>) => void;
	setThinkingLevel?: (level: AgentState["thinkingLevel"]) => void;
	replaceMessages?: (messages: AgentMessage[]) => void;
	appendMessage?: (message: AgentMessage) => void;
}

export function setAgentModel(agent: Agent, model: Model<any>): void {
	const compat = agent as unknown as LegacyAgent;
	if (compat.setModel) {
		compat.setModel(model);
		return;
	}
	agent.state.model = model;
}

export function setAgentThinkingLevel(agent: Agent, level: AgentState["thinkingLevel"]): void {
	const compat = agent as unknown as LegacyAgent;
	if (compat.setThinkingLevel) {
		compat.setThinkingLevel(level);
		return;
	}
	agent.state.thinkingLevel = level;
}

export function replaceAgentMessages(agent: Agent, messages: AgentMessage[]): void {
	const compat = agent as unknown as LegacyAgent;
	if (compat.replaceMessages) {
		compat.replaceMessages(messages);
		return;
	}
	agent.state.messages = messages;
}

export function appendAgentMessage(agent: Agent, message: AgentMessage): void {
	const compat = agent as unknown as LegacyAgent;
	if (compat.appendMessage) {
		compat.appendMessage(message);
		return;
	}
	agent.state.messages = [...agent.state.messages, message];
}
