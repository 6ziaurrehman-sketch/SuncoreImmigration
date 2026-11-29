export interface OfficeItem {
  id: string;
  badgeText: string;
  flagIcon?: string;
  addressText: string;
  hasMapPin: boolean;
  phoneValue: string;
  tel: string;
  type: "phone" | "email";
  mapLink?: string;
  mapEmbedUrl?: string;
}

export const OFFICES: OfficeItem[] = [
  {
    id: "canada",
    badgeText: "Canada Head Office",
    flagIcon: "/images/flag.png",
    addressText: "55 Westwinds Crescent NE Unit 103, Calgary, AB T3J 5H2, Canada",
    hasMapPin: true,
    phoneValue: "+1-587-306-2066",
    tel: "tel:+15873062066",
    type: "phone",
    mapLink:
      "https://www.google.com/maps/place/55+Westwinds+Crescent+NE+Unit+103,+Calgary,+AB+T3J+5H2,+Canada/@51.1033568,-113.9359841,10.53z/data=!4m6!3m5!1s0x537164803f66ac87:0x473ce29d7ec8bfb1!8m2!3d51.1074212!4d-113.9688071!16s%2Fg%2F11htm1ztxy?hl=en-US&entry=ttu&g_ep=EgoyMDI2MTExNi4wIKXMDSoASAFQAw%3D%3D",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=55+Westwinds+Crescent+NE+Unit+103,+Calgary,+AB+T3J+5H2,+Canada&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
  {
    id: "pakistan",
    badgeText: "🇵🇰 Regional Office",
    addressText: "2nd Floor, 116 MB, DHA Phase 6, Lahore",
    hasMapPin: true,
    phoneValue: "UAN: 0304-111-4480",
    tel: "tel:03041114480",
    type: "phone",
    mapLink:
      "https://www.google.com/maps/place/Suncore+Immigration+Solutions/@31.4799557,74.4491869,17z/data=!3m1!4b1!4m6!3m5!1s0x391909fa56eea77b:0xdb18010fc99d12fe!8m2!3d31.4799512!4d74.4517618!16s%2Fg%2F11x7h1byj1?entry=ttu&g_ep=EgoyMDI2MTExNi4wIKXMDSoASAFQAw%3D%3D",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=31.4799512,74.4517618&t=&z=16&ie=UTF8&iwloc=&output=embed",
  },
  {
    id: "direct",
    badgeText: "✉️ Direct Assistance",
    addressText: "Email our team for questions & documentation",
    hasMapPin: false,
    phoneValue: "info@suncoreimmigration.com",
    tel: "mailto:info@suncoreimmigration.com",
    type: "email",
  },
];
