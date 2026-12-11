import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { articles } from "@/data/blog";
import { enquirySchema } from "@/components/site/EnquiryForm";
import { site, whatsappUrl } from "@/data/site";
import { AtolMark, IataMark, TrustStrip } from "@/components/site/TrustBadges";

const validEnquiry = {
  name: "Alex Traveller",
  email: "alex@example.com",
  phone: "0203 627 9555",
  destination: "maldives",
  departureDate: "2027-07-12",
  returnDate: "2027-07-19",
  adults: 2,
  children: 0,
  childrenAges: "",
  holidayType: "Beach holidays",
  preferredContact: "email",
  budget: "",
  departureAirport: "",
  message: "We would like a quiet beach holiday.",
  privacyConsent: true,
  website: "",
};

describe("Holiday Ventures content and contact rules", () => {
  it("uses the supplied official Instagram profile", () => {
    expect(site.social.instagram).toBe("https://www.instagram.com/holidayventures_uk/");
  });
  it("uses the supplied official YouTube profile", () => {
    expect(site.social.youtube).toBe("https://www.youtube.com/@HolidayVentures-uk");
  });
  it("uses the supplied official Facebook profile", () => {
    expect(site.social.facebook).toBe("https://www.facebook.com/holidayventuresofficial");
  });
  it("links to the company's exact Trustpilot review profile", () => {
    expect(site.trustpilotUrl).toBe("https://www.trustpilot.com/review/holidayventures.co.uk");
  });
  it("rejects an enquiry with a return date before departure", () => {
    const result = enquirySchema.safeParse({ ...validEnquiry, returnDate: "2027-07-11" });
    expect(result.success).toBe(false);
    if (!result.success) expect(result.error.issues.some((issue) => issue.path[0] === "returnDate")).toBe(true);
  });

  it("opens WhatsApp directly to the provided UK number", () => {
    expect(whatsappUrl()).toContain("https://wa.me/442036279555");
  });

  it("publishes ten distinct destination guides with search-ready metadata", () => {
    expect(articles).toHaveLength(10);
    expect(new Set(articles.map((item) => item.slug)).size).toBe(10);
    expect(new Set(articles.map((item) => item.metaTitle)).size).toBe(10);
    expect(new Set(articles.map((item) => item.image)).size).toBe(10);
    for (const item of articles) {
      expect(item.metaTitle.length).toBeLessThan(60);
      expect(item.metaDescription.length).toBeLessThan(160);
    }
  });
});
describe("Licence badge content", () => {
  it("shows ATOL and IATA marks without any placeholder licence number", () => {
    const { container } = render(<><AtolMark /><IataMark /><TrustStrip /></>);
    const text = container.textContent ?? "";
    expect(text).toContain("ATOL Protected");
    expect(text).toContain("IATA Accredited");
    expect(text).not.toContain("TBC");
  });
});
