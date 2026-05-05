// This file is auto-injected into index.html via seo.js
// It defines Akib Shariar's Person schema for Google Knowledge Panel

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Akib Shariar",
  "alternateName": ["Aki", "Akib"],
  "url": "https://akibshariar.com",
  "email": "contact@akibshariar.com",
  "jobTitle": "Mechanical Engineering & Production Technology Graduate",
  "description": "Akib Shariar (also known as Aki) is a Mechanical Engineering and Production Technology graduate from Häme University of Applied Sciences (HAMK), Finland. Specializing in manufacturing systems, quality management, and process optimization.",
  "alumniOf": [
    {
      "@type": "CollegeOrUniversity",
      "name": "Häme University of Applied Sciences",
      "alternateName": "HAMK",
      "url": "https://www.hamk.fi"
    },
    {
      "@type": "CollegeOrUniversity",
      "name": "Karelia University of Applied Sciences",
      "url": "https://www.karelia.fi"
    }
  ],
  "knowsAbout": [
    "Mechanical Engineering",
    "Production Technology",
    "Manufacturing Systems",
    "Quality Management",
    "Process Optimization",
    "PTC Creo",
    "Minitab",
    "Supply Chain",
    "Industrial Management"
  ],
  "knowsLanguage": ["Bangla", "English", "Finnish"],
  "nationality": "Bangladeshi",
  "homeLocation": {
    "@type": "Place",
    "name": "Finland"
  },
  "sameAs": []
};

// Website schema
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Akib Shariar — Portfolio",
  "alternateName": "Akib Shariar | Aki",
  "url": "https://akibshariar.com",
  "description": "Portfolio of Akib Shariar (Aki), Mechanical Engineering & Production Technology graduate based in Finland.",
  "author": {
    "@type": "Person",
    "name": "Akib Shariar"
  }
};

// Inject schemas into page
(function injectSchemas() {
  [personSchema, websiteSchema].forEach(schema => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  });
})();
