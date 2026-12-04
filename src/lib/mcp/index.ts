import { auth, defineMcp } from "@lovable.dev/mcp-js";
import listCoursesTool from "./tools/list-courses";
import getCourseUrlTool from "./tools/get-course-url";
import getContactTool from "./tools/get-contact";

const projectRef = import.meta.env["VITE_SUPABASE_PROJECT_ID"] ?? "project-ref-unset";

export default defineMcp({
  name: "rkia-eddabra",
  title: "Rkia EDDABRA",
  version: "0.1.0",
  instructions:
    "Tools for the Pr. Rkia EDDABRA academic portfolio (ISPITS Agadir). Use `list_courses` to discover Sage-Femme S1 course pages, `get_course_url` to resolve a course id to its public URL, and `get_contact` for contact information.",
  auth: auth.oauth.issuer({
    issuer: `https://${projectRef}.supabase.co/auth/v1`,
    acceptedAudiences: "authenticated",
  }),
  tools: [listCoursesTool, getCourseUrlTool, getContactTool],
});
