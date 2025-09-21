"use client";

import Script from "next/script";

export default function LocalBizSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "RentalService"],
    name: "VM Enterprise Scaffolding Rentals",
    url: "https://vmenterprisescaffolding.in",
    telephone: "+91-9913831984",
    image: "https://vmenterprisescaffolding.in/images/gglogo.png",
    description:
      "VM Enterprise offers scaffolding rental services across Gujarat, including cuplock, H-frame, shuttering plates, and jacks. Fast delivery, safe erection, and dismantling.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Mundra, Gujarat",
      addressLocality: "Mundra",
      addressRegion: "GJ",
      postalCode: "370421",
      addressCountry: "IN",
    },
    areaServed: [
      "Ahmedabad",
      "Surat",
      "Vadodara",
      "Rajkot",
      "Bhavnagar",
      "Jamnagar",
      "Gandhinagar",
      "Junagadh",
      "Godhra",
      "Bharuch",
      "Nadiad",
      "Mundra",
      "Navsari",
      "Morbi",
      "Vapi",
    ],
    openingHours: "Mo-Sa 09:00-21:00",
    priceRange: "₹₹",
    sameAs: [
      "https://www.facebook.com/",
      "https://www.instagram.com/",
      "https://www.linkedin.com/",
    ],
  };

  return (
    <Script
      id="ld-localbiz"
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
