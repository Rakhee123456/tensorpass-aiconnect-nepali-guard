// How a Nepali site uses this with the real AI Connect chat module.
// This file is an integration sketch, not part of the runnable demo:
// a live chat also needs your own TensorPass site key (public, starts
// with tpk_, created with `npx @tensorpass/aiconnect site-key <domain>`)
// and the visitor's AI Wallet. No key is included in this project.
import { AiChatPanel } from "@tensorpass/aiconnect-react";
import { NEPALI_GUARDS } from "../src/patterns.js";

export function ShopChat() {
  return (
    <AiChatPanel
      system="You recommend products from this site's catalog. Answer in the visitor's language, Nepali or English."
      mcp="/api/mcp"
      guards={NEPALI_GUARDS}
    />
  );
}
