// oc-rhythms in OpenCode Desktop: the Rhythms tab of Settings › Accounts (the page itself is shared; see accounts.ts).
import plugin from "@opencode/plugin"
import { setupAccounts } from "./accounts"

export default plugin.defineWindow(ctx => {
  setupAccounts(ctx, { service: "rhythms", rpcId: "oc-rhythms.admin", title: "Rhythms", icon: "user" })
})
