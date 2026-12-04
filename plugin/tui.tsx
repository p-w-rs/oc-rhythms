// oc-rhythms in the OpenCode TUI: /rhythms opens what Settings > Rhythms shows in OpenCode
// Desktop: accounts, browser sign-in, permissions, export and import.
import { accountItems, accountSummary, define, newAccountItem, submenu } from "./tui-admin.js"
import { inherited, RhythmsRpc, type StateView } from "./rpc.js"

const LABELS: Record<string, string> = { read: "read", write: "create & edit", delete: "delete", admin: "share & admin", delegate: "ask the Rhythms agent", manage: "edit account", remove: "remove account" }
const GROUPS: Record<string, readonly string[]> = {
  "Goals & check-ins": ["goals-read", "goals-write", "goals-delete", "goals-admin"],
  Documents: ["documents-read", "documents-write", "documents-delete", "documents-admin"],
  "People & teams": ["people-read", "people-write", "people-delete", "people-admin"],
  "Views & settings": ["workspace-read", "workspace-write", "workspace-delete", "workspace-admin"],
  "Rhythms agent & other": ["delegate", "other-read", "other-write", "other-delete"],
  Account: ["manage", "remove"],
}
const labels = Object.fromEntries(Object.values(GROUPS).flat().map(capability => [capability, LABELS[capability.replace(/^(goals|documents|people|workspace|other)-/, "")] ?? capability]))

export default define<StateView>({
  id: "oc-rhythms.tui",
  title: "Rhythms",
  slash: "rhythms",
  description: "Rhythms OKRs, check-ins and documents: sign-in, permissions",
  rpc: RhythmsRpc,
  bundle: true,
  menu: state => [
    ...state.accounts.map(account => submenu(account.id, accountSummary(account, account.workspace && `workspace ${account.workspace}`), "Accounts", () => accountItems(account, {
      signIn: true, complete: true, setDefault: true, permissions: { groups: GROUPS, labels }, inherited,
    }))),
    newAccountItem({ email: "the email your Rhythms profile uses" }),
  ],
})
