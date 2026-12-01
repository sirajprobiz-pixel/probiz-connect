import sales from "../assets/sales1.png";
import dealer from "../assets/blog1.jpeg";
import employee from "../assets/emp.png";
import partner from "../assets/partner1.webp";
import ecosystem from "../assets/hero.png";
import integrations from "../assets/home.png";
import communication from "../assets/side1.png";
import analytics from "../assets/sales2.png";
import growth from "../assets/about.jpg";
import contact from "../assets/mascot1.png";

// Every page uses locally bundled, content-related artwork from the asset library.
export const pageAssets: Record<string, string> = {
  sales, dealer, employee, partner, ecosystem, integrations,
  communication, analytics, growth, contact,
};
export const asset = (name: string) => pageAssets[name] || ecosystem;
export const programs = [
  {
    "slug": "sales-connect",
    "legacySlug": "junior",
    "name": "Sales Connect",
    "tag": "Sales & Distribution Management",
    "image": "sales",
    "intro": "Transform your sales operations.",
    "description": "We recognise the challenges brands face in managing sales and distribution. Our comprehensive solutions streamline operations and increase revenue.",
    "points": [
      "Real-time Order Processing — Process orders instantly with automated workflows and real-time status updates for seamless operations.",
      "Inventory Tracking — Monitor stock levels and automate reorder processes with intelligent forecasting and alerts.",
      "Performance Analytics — Gain valuable insights into sales trends and revenue with our powerful reporting tools.",
      "Incentive Management — Design and track incentive programs to motivate your sales team effectively.",
      "Seamless Communication — Connect stakeholders with integrated messaging and notification systems.",
      "Route Optimization — Optimize delivery routes and reduce operational costs with AI-powered planning."
    ],
    "coach": "Probiz Connect",
    "format": "Cloud SaaS platform",
    "focus": "Sales performance",
    "faqs": [
      [
        "How does Sales Connect integrate with existing systems?",
        "Sales Connect offers seamless integration with popular CRM, ERP, and accounting systems through our comprehensive API. We support real-time data synchronization and provide dedicated support during the integration process."
      ],
      [
        "What kind of reporting and analytics are available?",
        "Our platform provides comprehensive analytics including sales performance metrics, inventory turnover rates, dealer performance scorecards, territory analysis, and custom reporting dashboards. All reports can be scheduled and automated."
      ],
      [
        "Is there mobile support for field sales teams?",
        "Yes, Sales Connect includes a fully-featured mobile app for iOS and Android. Field sales teams can access real-time inventory, process orders, communicate with dealers, and update customer information on the go."
      ],
      [
        "How secure is the data on Sales Connect?",
        "We implement enterprise-grade security with 256-bit SSL encryption, regular security audits, role-based access controls, and SOC 2 compliance. Your data is backed up regularly and stored in secure, geographically distributed data centers."
      ],
      [
        "What support is available during implementation?",
        "We provide comprehensive onboarding including dedicated account managers, technical support team, training sessions for your staff, and ongoing support. Implementation typically takes 2-4 weeks depending on complexity."
      ],
      [
        "Can the system handle multiple currencies and regions?",
        "Yes, Sales Connect supports multi-currency operations, regional pricing strategies, localized tax calculations, and can be configured for different time zones and business rules across various markets."
      ]
    ]
  },
  {
    "slug": "dealer-connect",
    "legacySlug": "performance",
    "name": "Dealer Connect",
    "tag": "Dealer & Distributor Management",
    "image": "dealer",
    "intro": "Build your network for success.",
    "description": "In today’s competitive market, an efficient dealer and distributor network is vital for sustained growth and market leadership. Our platform streamlines operations and boosts performance.",
    "points": [
      "Streamlined Order Processing — Probiz Connect's intuitive platform streamlines order management, enabling dealers and distributors to place orders easily and allowing your sales team to track them in real-time. This approach reduces delays and errors, ensuring quicker fulfilment of customer demands.",
      "Real-time Inventory Tracking — Monitor your inventory in real time with Probiz Connect’s accurate stock data, enabling efficient management, preventing stockouts, and informing restocking decisions.",
      "Sales and Revenue Tracking — Probiz Connect's powerful reporting tools provide key insights into sales trends and revenue, helping you identify top-selling products and high-demand regions to strategize and optimize your sales efforts.",
      "Enhanced Communication — Probiz Connect serves as a centralised platform for seamless communication between your team and your dealers and distributors. Instant messaging, announcements, and updates keep everyone informed and aligned, fostering a stronger and more cohesive distribution network.",
      "Performance Analysis and Incentive Management — Stay ahead of the competition by monitoring the performance of your dealers and distributors. Probiz Connect equips you with detailed analytics and performance reports, enabling you to identify top-performing partners and reward them with incentives, thus fostering a motivated distribution network.",
      "Diverse Reward Mechanisms — Partners can be awarded points for completing specific tasks or actions, such as scanning a coupon placed inside products like paints. This interactive approach not only incentivizes partners but also encourages end customers to engage with your products and promotions actively."
    ],
    "coach": "Probiz Connect",
    "format": "Cloud SaaS platform",
    "focus": "Network efficiency",
    "faqs": [
      [
        "What is the size of your dealer network?",
        "Whether you have a small network of dealers or a vast distribution network spanning multiple regions, Probiz Connect is designed to scale alongside your business."
      ],
      [
        "Will you be able to identify the top-performing dealer, distributor, or partner?",
        "Probizconnect equips you with detailed analytics and performance reports, enabling you to identify top-performing partners and reward them with incentives, thus fostering a motivated distribution network."
      ],
      [
        "How will you measure your growth?",
        "Gain valuable insights into your sales trends and revenue generation with Probizconnect's robust reporting tools."
      ],
      [
        "How does Dealer Connect help manage large distributor networks?",
        "Dealer Connect provides a centralized platform to manage your entire network with features like automated order processing, real-time inventory tracking, performance monitoring, and streamlined communication. This allows you to efficiently oversee hundreds or thousands of dealers from one dashboard."
      ],
      [
        "What kind of performance analytics are available for dealers?",
        "Our platform offers comprehensive analytics including sales performance metrics, inventory turnover rates, order processing times, customer satisfaction scores, and revenue tracking. You can identify top-performing dealers and create custom reports to make data-driven decisions."
      ],
      [
        "How do dealer incentives work in the platform?",
        "The incentive management system allows you to create custom reward programs based on performance metrics like sales volume, customer acquisition, or territory growth. You can automatically track achievements and distribute rewards to motivate your dealer network."
      ],
      [
        "Can the platform integrate with existing business systems?",
        "Yes, Dealer Connect offers robust integration capabilities with popular ERP, CRM, and accounting systems. Our API allows seamless data synchronization and workflow automation with your existing business infrastructure."
      ],
      [
        "What support is provided for dealer onboarding?",
        "We provide comprehensive onboarding support including dealer training programs, technical setup assistance, documentation, and dedicated support teams. Our goal is to ensure smooth adoption across your entire network."
      ]
    ]
  },
  {
    "slug": "employee-connect",
    "legacySlug": "adult",
    "name": "Employee Connect",
    "tag": "Field Sales & Distribution Employee Empowerment",
    "image": "employee",
    "intro": "Empower your sales team to excel.",
    "description": "Your employees are the frontline representatives of your brand. Equip your team with the tools and technology they need to drive revenue and build lasting customer relationships.",
    "points": [
      "Intelligent Route Optimization — Plan sales routes efficiently with intelligent navigation features, saving time and fuel costs while maximizing customer visits.",
      "Mobile Customer Access — Access crucial customer information on the go. Your sales team can view customer history, preferences, and data anytime, anywhere.",
      "Performance Tracking — Monitor individual and team performance with comprehensive analytics and KPI tracking for continuous improvement.",
      "Mobile Sales Tools — Comprehensive mobile application equipped with all essential sales tools for field representatives to excel in their roles.",
      "Team Communication — Streamlined communication channels between field staff, management, and support teams for seamless coordination.",
      "Employee Empowerment — Comprehensive solution to empower field sales employees with tools, training, and technology for exceptional performance."
    ],
    "coach": "Probiz Connect",
    "format": "Cloud SaaS platform",
    "focus": "Field productivity",
    "faqs": [
      [
        "How does the mobile application work for field sales teams?",
        "Our mobile app provides comprehensive field sales tools including customer management, order processing, inventory access, route optimization, and real-time communication. It works offline and syncs data when connected, ensuring your team is always productive."
      ],
      [
        "What kind of route optimization features are available?",
        "The intelligent route optimization uses GPS and traffic data to plan the most efficient routes, considering factors like customer priority, appointment times, traffic conditions, and fuel costs. This can reduce travel time by up to 40% and significantly cut fuel expenses."
      ],
      [
        "How does customer data access work on mobile devices?",
        "Sales representatives can access complete customer profiles, purchase history, preferences, communication logs, and pending orders directly on their mobile devices. The data is secured with enterprise-grade encryption and automatically syncs across all platforms."
      ],
      [
        "What performance tracking metrics are available?",
        "The system tracks various KPIs including sales targets, conversion rates, customer visits, order values, territory coverage, and individual performance metrics. Managers get real-time dashboards while field staff receive personalized performance insights."
      ],
      [
        "Is training provided for the employee empowerment tools?",
        "Yes, we provide comprehensive training programs including onboarding sessions, video tutorials, user manuals, and ongoing support. Our training covers all aspects of the platform to ensure maximum adoption and effectiveness."
      ]
    ]
  },
  {
    "slug": "partner-connect",
    "legacySlug": "private",
    "name": "Partner Connect",
    "tag": "Partner Loyalty & Engagement",
    "image": "partner",
    "intro": "Bridge to your success.",
    "description": "Partners are the bridge between your business and end consumers. They interact with customers, promote products, and handle the single point of purchase.",
    "points": [
      "Bridge to End Consumers — Partners serve as the vital bridge between your business and end consumers, facilitating seamless product promotion and purchase experiences.",
      "Visual Merchandising (Planogram) — Handle visual merchandising strategies to maximize performance and profits, as product visibility is crucial for consumers.",
      "Loyalty Programs & Rewards — Enhance relationships with partners through comprehensive loyalty programs and reward mechanisms for better customer engagement.",
      "Single Point of Purchase — Partners manage the complete purchase journey, serving as the single point of contact for end consumers.",
      "Focus on Core Business — Partner Connect enables you to focus on manufacturing and distribution while partners handle market-facing activities.",
      "Market Expansion — Leverage partner networks to expand market reach without the enormous effort of direct selling to consumers."
    ],
    "coach": "Probiz Connect",
    "format": "Cloud SaaS platform",
    "focus": "Partner engagement",
    "faqs": [
      [
        "What makes partners essential for business success?",
        "Partners serve as the bridge between you and your end consumers, handling direct interactions, product promotion, and purchases. Without partners, you would need enormous effort to sell products directly to market, making partner networks crucial for efficient market reach."
      ],
      [
        "How do visual merchandising and planograms work?",
        "Partners handle visual merchandising strategies including planogram implementation to maximize performance and profits. Product visibility is crucial for consumers, and strategic placement through visual merchandising significantly impacts sales success."
      ],
      [
        "What loyalty programs and rewards are available for partners?",
        "We offer comprehensive loyalty programs and reward mechanisms that enhance relationships with partners, enabling them to better engage with customers. These programs include performance-based incentives, recognition systems, and exclusive benefits."
      ],
      [
        "How does Partner Connect help focus on core business?",
        "Partner Connect enables you to focus on manufacturing and distribution of your goods while partners handle market-facing activities. This delegation allows you to concentrate on what you do best while leveraging partner expertise for customer engagement."
      ],
      [
        "What support is provided to partners?",
        "We provide comprehensive support including training programs, marketing materials, technical assistance, performance analytics, and dedicated account management. Our 24/7 support ensures partners have everything they need to succeed."
      ]
    ]
  }
];
export const coaches = [
  {
    "name": "Intelligent Route Optimization",
    "role": "Employee Connect",
    "image": "employee",
    "badge": "Smart route planning",
    "bio": "Plan sales routes efficiently with intelligent navigation features, saving time and fuel costs while maximizing customer visits.",
    "specialty": "Route efficiency"
  },
  {
    "name": "Mobile Customer Access",
    "role": "Employee Connect",
    "image": "communication",
    "badge": "Mobile-first design",
    "bio": "Access crucial customer information on the go. Your sales team can view customer history, preferences, and data anytime, anywhere.",
    "specialty": "Customer insights"
  },
  {
    "name": "Performance Tracking",
    "role": "Employee Connect",
    "image": "analytics",
    "badge": "KPI monitoring",
    "bio": "Monitor individual and team performance with comprehensive analytics and KPI tracking for continuous improvement.",
    "specialty": "Performance analytics"
  },
  {
    "name": "Team Communication",
    "role": "Employee Connect",
    "image": "partner",
    "badge": "Real-time updates",
    "bio": "Streamlined communication channels between field staff, management, and support teams for seamless coordination.",
    "specialty": "Team coordination"
  }
];
export const memberships = [
  {
    "name": "Sales Connect",
    "price": "Let’s talk",
    "description": "We recognise the challenges brands face in managing sales and distribution. Our comprehensive solutions streamline operations and increase revenue.",
    "perks": [
      "Real-time order processing",
      "Inventory tracking",
      "Performance analytics",
      "Incentive management"
    ]
  },
  {
    "name": "Dealer Connect",
    "price": "Let’s talk",
    "description": "In today’s competitive market, an efficient dealer and distributor network is vital for sustained growth and market leadership. Our platform streamlines operations and boosts performance.",
    "perks": [
      "Centralised dealer management",
      "Live inventory visibility",
      "Sales and revenue tracking",
      "Incentive and reward programs"
    ]
  },
  {
    "name": "Partner Connect",
    "price": "Let’s talk",
    "description": "Partners are the bridge between your business and end consumers. They interact with customers, promote products, and handle the single point of purchase.",
    "perks": [
      "Dedicated partner portal",
      "Loyalty and reward programs",
      "Promotion and campaign management",
      "Partner performance tracking"
    ]
  }
];
export const events = [
  {
    "title": "User Management System",
    "tag": "Profiles · Access control",
    "image": "communication",
    "description": "Sophisticated user management system designed to empower businesses with tools for managing sales force and dealer profiles efficiently."
  },
  {
    "title": "Seamless Integrations",
    "tag": "Ecosystem · 25+ integrations",
    "image": "integrations",
    "description": "Connect with your favorite tools and services through our extensive integration library and API capabilities."
  },
  {
    "title": "Workflow Automation",
    "tag": "Automation · Efficiency",
    "image": "growth",
    "description": "Automate repetitive tasks and streamline business processes with intelligent workflow management."
  }
];
export const faqs = [
  [
    "How does Sales Connect integrate with existing systems?",
    "Sales Connect offers seamless integration with popular CRM, ERP, and accounting systems through our comprehensive API. We support real-time data synchronization and provide dedicated support during the integration process."
  ],
  [
    "How does Dealer Connect help manage large distributor networks?",
    "Dealer Connect provides a centralized platform to manage your entire network with features like automated order processing, real-time inventory tracking, performance monitoring, and streamlined communication. This allows you to efficiently oversee hundreds or thousands of dealers from one dashboard."
  ],
  [
    "How does the mobile application work for field sales teams?",
    "Our mobile app provides comprehensive field sales tools including customer management, order processing, inventory access, route optimization, and real-time communication. It works offline and syncs data when connected, ensuring your team is always productive."
  ],
  [
    "What loyalty programs and rewards are available for partners?",
    "We offer comprehensive loyalty programs and reward mechanisms that enhance relationships with partners, enabling them to better engage with customers. These programs include performance-based incentives, recognition systems, and exclusive benefits."
  ]
];
