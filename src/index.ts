#!/usr/bin/env node
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";
import { buildAssessClaimTool } from "./tools/assess-claim.js";
import { buildGetFlightStatusTool } from "./tools/get-flight-status.js";
import { buildDraftLetterTool } from "./tools/draft-letter.js";

const assessClaim = buildAssessClaimTool();
const getFlightStatus = buildGetFlightStatusTool(process.env.AVIATIONSTACK_API_KEY);
const draftLetter = buildDraftLetterTool();

const tools = [assessClaim, getFlightStatus, draftLetter];

const server = new Server(
  { name: "flight-claim-mcp", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: tools.map(t => t.definition),
}));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;
  const tool = tools.find(t => t.definition.name === name);

  if (!tool) {
    return {
      content: [{ type: "text", text: `Unknown tool: ${name}` }],
      isError: true,
    };
  }

  try {
    return await tool.handler(args as Record<string, unknown>);
  } catch (err) {
    return {
      content: [{ type: "text", text: `Error: ${err instanceof Error ? err.message : String(err)}` }],
      isError: true,
    };
  }
});

const transport = new StdioServerTransport();
await server.connect(transport);
