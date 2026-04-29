import { freezeAccount, getAdminOverview } from "@/services/admin.service";

export async function handleAdminOverview() {
  return getAdminOverview();
}

export async function handleFreezeAccount(accountId: string, freeze: boolean) {
  return freezeAccount(accountId, freeze);
}
