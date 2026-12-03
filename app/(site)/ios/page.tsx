import { VersionHome, versionMetadata } from "@/components/VersionHome";

export const generateMetadata = () => versionMetadata("ios");

export default function Page() {
  return <VersionHome version="ios" />;
}
