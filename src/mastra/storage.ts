import { D1Store } from "@mastra/cloudflare-d1";
import { getCloudflareContext } from "@opennextjs/cloudflare";

const isMastraDev = process.env.MASTRA_DEV === "true";

const storage = ({ prefix = "mastra_" }: { prefix?: string } = {}) => {
  if (isMastraDev) {
    return new D1Store({
      accountId: process.env.CLOUDFLARE_ACCOUNT_ID!, // Cloudflare Account ID
      databaseId: process.env.CLOUDFLARE_DATABASE_ID!, // D1 Database ID
      apiToken: process.env.CLOUDFLARE_D1_TOKEN!, // Cloudflare API Token
      tablePrefix: prefix, // Optional: isolate tables per environment
    });
  }

  const { env } = getCloudflareContext();

  return new D1Store({
    binding: env.DB,
    tablePrefix: prefix,
  });
};

export default storage;
