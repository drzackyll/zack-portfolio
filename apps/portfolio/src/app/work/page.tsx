import { WorkIndex } from "@/components/WorkIndex";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Work",
  description:
    "Selected work: dispatch analytics at Rescue.co, AI dispatching at Optimal Dynamics, UNICEF's Magasin, open-source Superset and the Zyne design system.",
  path: "/work",
});

export default function WorkPage() {
  return <WorkIndex />;
}
