// Central business config. Licence numbers and WhatsApp are placeholders the client will supply.
export const site = {
  name: "Holiday Ventures",
  domain: "holidayventures.co.uk",
  url: "https://holidayventures.co.uk",
  email: "info@holidayventures.co.uk",
  phone: "0203 627 9555",
  phoneIntl: "+442036279555",
  whatsapp: "442036279555",
  address: { line1: "Office 2, 58 Coldharbour Lane", town: "Hayes", region: "England", postcode: "UB3 3ES", country: "GB" },
  visitNote: "Mon–Fri 9:30am–6:00pm · Sat 10:00am–4:00pm · Sun closed",
  atolNumber: "[ATOL number TBC]",
  iataNumber: "[IATA number TBC]",
  social: { facebook: "#", instagram: "#", youtube: "#", tiktok: "#" },
};
export const whatsappUrl = (text = "Hi Holiday Ventures, I'd like help planning a holiday.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
