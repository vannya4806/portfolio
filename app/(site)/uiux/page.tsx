import { VersionHome, versionMetadata } from "@/components/VersionHome";

export const generateMetadata = () => versionMetadata("uiux");

export default function Page() {
  return <VersionHome version="uiux" />;
}
