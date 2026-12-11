// Central business config. Licence numbers are supplied on request until official details are confirmed.
export const site = {
  name: "Holiday Ventures",
  domain: "holidayventures.co.uk",
  url: "https://holidayventures.lovable.app",
  email: "info@holidayventures.co.uk",
  phone: "0203 627 9555",
  phoneIntl: "+442036279555",
  whatsapp: "442036279555",
  trustpilotUrl: "https://www.trustpilot.com/review/holidayventures.co.uk",
  address: { line1: "Office 2, 58 Coldharbour Lane", town: "Hayes", region: "England", postcode: "UB3 3ES", country: "GB" },
  visitNote: "Mon–Fri 9:30am–6:00pm · Sat 10:00am–4:00pm · Sun closed",
  social: { facebook: "https://www.facebook.com/holidayventuresofficial", instagram: "https://www.instagram.com/holidayventures_uk/", youtube: "https://www.youtube.com/@HolidayVentures-uk", tiktok: "#" },
};
export const whatsappUrl = (text = "Hi Holiday Ventures, I'd like help planning a holiday.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
