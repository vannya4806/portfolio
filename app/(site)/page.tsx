import { VersionHome, versionMetadata } from "@/components/VersionHome";

export const generateMetadata = () => versionMetadata("ai");

export default function Page() {
  return <VersionHome version="ai" />;
}
