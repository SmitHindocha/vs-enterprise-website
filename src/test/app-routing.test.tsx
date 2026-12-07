import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { businessHours, companyRegistration } from "@/lib/site-content";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it.each(["/products", "/about", "/contact"])("matches the separate %s page", (path) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes(path);

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    expect(matches.at(-1)?.fullPath).toBe(path);
  });

  it("keeps the stated business days and hours", () => {
    expect(businessHours).toEqual({
      days: { start: "Saturday", end: "Thursday" },
      opensAt: { hour: 9, minute: 0 },
      closesAt: { hour: 19, minute: 30 },
      closedDay: "Friday",
    });
  });

  it("keeps the stated GST and MSME registration details", () => {
    expect(companyRegistration).toBe(
      "Registered MSME & GST Compliant Enterprise | GSTIN: 24ABZPH4510Q1Z3 | URN: UDYAM-GJ-10-0031832",
    );
  });
});
