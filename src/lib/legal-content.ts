export type LegalBlock =
  | { type: "paragraph"; text: string }
  | { type: "lead"; label: string; text: string }
  | { type: "list"; items: string[] }
  | { type: "link"; label: string; href: string };

export type LegalSection = { title: string; blocks: LegalBlock[] };

export const termsSections: LegalSection[] = [
  {
    title: "1. Introduction, acceptance and eligibility",
    blocks: [
      {
        type: "paragraph",
        text: "These Terms govern access to and use of the Harambee Yetu digital crowdfunding platform, operated from Nairobi, Kenya. By browsing, registering, creating a campaign, or making a donation, you agree to these Terms and the Privacy Policy. If you do not agree, stop using the Platform.",
      },
      {
        type: "paragraph",
        text: "These Terms are governed by the laws of the Republic of Kenya. You must be at least 18 years old, or use the Platform with the express consent and supervision of a parent or legal guardian; be capable of entering a binding agreement under Kenyan law; not be prohibited from using the Platform; and provide truthful information. We may suspend access where eligibility requirements are not met.",
      },
    ],
  },
  {
    title: "2. Definitions",
    blocks: [
      {
        type: "list",
        items: [
        "Platform means the Harambee Yetu website and associated services at harambeeyetu.lovable.app.",
        "User means anyone who accesses or uses the Platform.",
        "Account means a registered user profile.",
        "Campaign means a fundraising initiative created and managed by an Organizer.",
        "Organizer means a User who creates or manages a Campaign.",
        "Donor means a User who makes a contribution to a Campaign.",
        "Funds means money contributed through the Platform in connection with a Campaign.",
        "M-Pesa means the mobile money service operated by Safaricom PLC; Daraja API means Safaricom's payment interface.",
        "Content means text, images, updates, or other material submitted by Users.",
        ],
      },
    ],
  },
  {
    title: "3. Account registration and responsibilities",
    blocks: [
      {
        type: "paragraph",
        text: "Some features, including creating a Campaign, require an Account. You must provide accurate, complete, current information and update it when it changes. Your Account is personal to you and cannot be sold, transferred, or assigned.",
      },
      {
        type: "paragraph",
        text: "You are responsible for keeping your sign-in details secure and for activity under your Account. Do not register using a false identity, another person's information, or for an unlawful purpose. Contact legal@harambee-yetu.com promptly if you suspect unauthorised access. We may verify account information and suspend or close accounts with false or misleading details. One Account per person is permitted; creating additional accounts to evade a suspension or misuse the Platform is prohibited.",
      },
    ],
  },
  {
    title: "4. Campaign creation and Organizer obligations",
    blocks: [
      {
        type: "paragraph",
        text: "Harambee Yetu may review Campaigns and may reject, suspend, or remove a Campaign where appropriate. A listing is not a verification or guarantee of the Organizer or cause.",
      },
      {
        type: "lead",
        label: "Organizer warranties",
        text: "By creating a Campaign, you confirm that:",
      },
      {
        type: "list",
        items: [
          "The Campaign and its purpose are genuine, accurate, and not misleading.",
          "Funds will be used only for the purpose stated in the Campaign.",
          "You have the authority to raise funds for the stated cause.",
          "The Campaign does not violate applicable law, a court order, or another person's rights.",
          "You are not raising funds for a sanctioned person, entity, or cause.",
          "Your story, photographs, and other Content are truthful and do not infringe another person's rights.",
        ],
      },
      {
        type: "lead",
        label: "Organizer M-Pesa number",
        text: "You must provide a valid M-Pesa phone number when creating a Campaign. It is kept private and is not shown on public Campaign pages. The current test payment setup does not route donations directly to that number or provide Organizer payouts; the number is intended for a future payout flow. You are responsible for keeping it accurate.",
      },
      {
        type: "lead",
        label: "Campaign updates",
        text: "Organizers are expected to post regular updates. Abandoning a Campaign after receiving funds without communicating with Donors may breach these Terms and may be treated as fraud.",
      },
      {
        type: "lead",
        label: "Campaign deadlines",
        text: "When a Campaign with a deadline reaches that date, donations stop. The Campaign is removed from discovery but remains available by direct link. The Organizer has 48 hours to extend or close it; otherwise, it is automatically closed. Campaigns with no deadline remain open until the Organizer closes them or Harambee Yetu removes them.",
      },
      {
        type: "paragraph",
        text: "Harambee Yetu does not guarantee that a Campaign will reach its goal or raise any particular amount.",
      },
    ],
  },
  {
    title: "5. Donor terms and donation rules",
    blocks: [
      {
        type: "lead",
        label: "Voluntary donations",
        text: "Donations are voluntary. Before giving, read the Campaign description and decide whether you wish to contribute.",
      },
      {
        type: "lead",
        label: "Anonymous donations",
        text: "You may donate without an Account and may choose to appear as Anonymous. Payment processing may still provide transaction information to Safaricom. Anonymous donor details are not displayed publicly.",
      },
      {
        type: "lead",
        label: "Donor due diligence",
        text: "Harambee Yetu does not independently verify every Campaign. You are responsible for assessing a Campaign before donating. We are not liable for losses caused by a Campaign that is later found to be fraudulent or misleading, subject to rights that cannot be excluded under Kenyan law.",
      },
      {
        type: "lead",
        label: "Public donor leaderboard",
        text: "Donations, including anonymous donations, are counted toward the public leaderboard. Anonymous contributions appear as Anonymous without identifying details. This counting is a condition of using the donation feature and cannot be opted out of. Harambee Yetu may use leaderboard information for platform communications and promotion.",
      },
      {
        type: "lead",
        label: "Refunds",
        text: "A completed M-Pesa payment may not be automatically reversible. Refunds are considered where a Campaign is confirmed fraudulent, funds cannot be delivered because of incorrect payout details, or a refund is required by law. Send written requests to legal@harambee-yetu.com within 30 days of the payment. We do not guarantee a refund, and mandatory legal rights remain unaffected.",
      },
      {
        type: "paragraph",
        text: "Harambee Yetu does not provide tax advice. You are responsible for the tax treatment of your donation and should consult a tax adviser if needed.",
      },
    ],
  },
  {
    title: "6. Payment processing and disbursement",
    blocks: [
      {
        type: "paragraph",
        text: "Donations are started through the Platform's Donate Now flow. When enabled, the flow requests an M-Pesa prompt and records a donation only after payment confirmation. Public Campaign pages do not provide direct Paybill instructions outside that tracked flow.",
      },
      {
        type: "lead",
        label: "Current testing status",
        text: "The current M-Pesa integration is configured for Safaricom sandbox testing. A sandbox prompt and confirmation are tests, not a live payment or a promise that real funds have been collected. Campaign-specific Till or Paybill routing and Organizer payouts are not currently available. We will update these Terms before launching live payments.",
      },
      {
        type: "lead",
        label: "Fees and disbursement",
        text: "The current test flow does not display or charge a Platform Fee and does not disburse funds to Organizers. Any future fee, live payment arrangement, or disbursement process will be disclosed before it is offered and reflected in updated Terms.",
      },
      {
        type: "paragraph",
        text: "M-Pesa transactions depend on Safaricom's systems. Harambee Yetu is not a bank or financial institution. Do not treat a test transaction as a real donation.",
      },
    ],
  },
  {
    title: "7. Prohibited conduct and enforcement",
    blocks: [
      {
        type: "list",
        items: [
          "Creating a false or misleading Campaign or misrepresenting how funds will be used.",
          "Using the Platform to launder money, finance terrorism, or violate Kenyan law or sanctions.",
          "Impersonating a person or organisation or misrepresenting an affiliation.",
          "Using funds for a purpose other than the stated Campaign purpose.",
          "Creating extra accounts to evade a suspension or exploit the Platform.",
          "Attempting unauthorised access to the Platform, its systems, or another User's Account.",
          "Using unauthorised bots, scrapers, or scripts to interact with the Platform.",
          "Posting defamatory, obscene, hateful, discriminatory, harassing, or threatening Content.",
          "Violating the Computer Misuse and Cybercrimes Act, 2018, the Penal Code, or other applicable Kenyan law.",
          "Interfering with or disrupting the Platform or its infrastructure.",
        ],
      },
      {
        type: "paragraph",
        text: "We may investigate suspected violations, suspend access, cancel Campaigns, withhold funds where legally permitted, and refer conduct to relevant Kenyan authorities. We will comply with lawful requests for User data.",
      },
    ],
  },
  {
    title: "8. Limitation of liability and indemnity",
    blocks: [
      {
        type: "paragraph",
        text: "To the maximum extent permitted by Kenyan law, Harambee Yetu and its directors, officers, employees, contractors, and agents are not liable for indirect or consequential loss; loss of funds, revenue, profits, data, goodwill, or opportunity; fraudulent Campaigns or Organizer conduct; technical failures or delays in M-Pesa or other third-party services; unauthorised access by third parties; or interruption of the Platform.",
      },
      {
        type: "paragraph",
        text: "Where liability cannot be excluded, our aggregate liability will not exceed the Platform Fees collected from your transactions in the three months before the event giving rise to the claim, to the extent that limitation is lawful. As an Organizer, you agree to indemnify Harambee Yetu against claims arising from your Campaign, its Content, your use of funds, your breach of law or these Terms, or your fraud, misrepresentation, or negligence. Nothing limits mandatory consumer rights under Kenyan law.",
      },
    ],
  },
  {
    title: "9. Disclaimers and no warranties",
    blocks: [
      {
        type: "paragraph",
        text: "The Platform is provided on an as-is and as-available basis. To the maximum extent permitted by law, we do not warrant uninterrupted, timely, secure, or error-free access; that every defect will be corrected; that the Platform is free of harmful components; that Campaigns are legitimate or accurate; that a Campaign will reach its goal or use funds as stated; or that an Organizer is who they claim to be.",
      },
      {
        type: "paragraph",
        text: "A Campaign listing is not an endorsement, verification, or guarantee by Harambee Yetu. The Platform relies on third-party services, including M-Pesa, Google sign-in, and Lovable Cloud; we do not warrant those services' availability or performance.",
      },
    ],
  },
  {
    title: "10. Intellectual property",
    blocks: [
      {
        type: "paragraph",
        text: "The Harambee Yetu name, design, software, graphics, and other Platform materials are owned by or licensed to Harambee Yetu and protected by applicable intellectual-property laws. You may not copy, modify, distribute, or create derivative works from them without written permission.",
      },
      {
        type: "paragraph",
        text: "You retain ownership of your Campaign descriptions, photographs, updates, and other Content. By submitting Content, you grant Harambee Yetu a non-exclusive, royalty-free, worldwide licence to use, display, reproduce, and distribute it on the Platform and in connection with promoting the Platform while the Content remains available. You confirm that you own or have rights to the Content, that it does not infringe another person's rights or break the law, and you agree to indemnify Harambee Yetu against related claims. For an intellectual-property takedown request, contact legal@harambee-yetu.com with details.",
      },
    ],
  },
  {
    title: "11. Termination and suspension",
    blocks: [
      {
        type: "paragraph",
        text: "You may request account closure by contacting legal@harambee-yetu.com. Closure does not reverse completed or pending transactions, and transaction records may be retained as required by law.",
      },
      {
        type: "paragraph",
        text: "We may suspend or terminate access, with or without prior notice, if you breach these Terms; we reasonably suspect fraud, money laundering, or unlawful conduct; a legal authority requires it; you provide false information; your Campaign violates these Terms; or continued access creates a risk to the Platform or others. Where termination affects a Campaign or funds, we may pause related activity while investigating and will act subject to applicable law.",
      },
    ],
  },
  {
    title: "12. Governing law and disputes",
    blocks: [
      {
        type: "paragraph",
        text: "These Terms and disputes connected with the Platform or a transaction are governed by the laws of the Republic of Kenya. The courts of Kenya, with Nairobi County courts having primary jurisdiction, have jurisdiction over disputes.",
      },
      {
        type: "paragraph",
        text: "Before beginning formal proceedings, contact legal@harambee-yetu.com in writing and allow 30 days for an informal resolution attempt. This does not prevent urgent relief or complaints to the Office of the Data Protection Commissioner, the Communications Authority of Kenya, the Competition Authority of Kenya, or another relevant regulator. These Terms are written in English; if a translation conflicts, the English version prevails.",
      },
    ],
  },
  {
    title: "13. General provisions",
    blocks: [
      {
        type: "paragraph",
        text: "These Terms and the Privacy Policy are the entire agreement about use of the Platform. If a court finds a provision invalid or unenforceable, the remaining provisions continue in effect. Not enforcing a provision once is not a waiver; a waiver must be written and signed by an authorised representative.",
      },
      {
        type: "paragraph",
        text: "We may amend these Terms. For material changes, we will provide at least 14 days' notice through the Platform or by email where possible. Continued use after the effective date means acceptance. Neither party is liable for delay caused by events beyond reasonable control, including government action, network failures, or Safaricom outages. You may not assign your rights without written consent; we may assign ours as permitted by law.",
      },
      {
        type: "lead",
        label: "Contact and effective date",
        text: "Email legal@harambee-yetu.com. Address: Nairobi, Kenya. Effective date: 23 November 2026. This document is not legal advice; Harambee Yetu recommends independent legal review.",
      },
    ],
  },
];

export const privacySections: LegalSection[] = [
  {
    title: "1. Overview",
    blocks: [
      {
        type: "paragraph",
        text: "This Privacy Policy explains how Harambee Yetu collects, uses, stores, shares, and protects personal data when you use the crowdfunding platform at harambeeyetu.lovable.app. It applies to Organizers, Donors, and visitors. We handle data in accordance with Kenya's Data Protection Act, 2019, Article 31 of the Constitution of Kenya, 2010, and other applicable law. Read this Policy with our Terms of Service. If you do not agree, stop using the Platform.",
      },
    ],
  },
  {
    title: "2. Who we are and how to contact us",
    blocks: [
      {
        type: "paragraph",
        text: "Harambee Yetu is a digital crowdfunding platform operated under Kenyan law and based in Nairobi, Kenya. Harambee Yetu is the data controller for personal data collected through the Platform.",
      },
      {
        type: "lead",
        label: "Contact and Data Protection Officer",
        text: "Email legal@harambee-yetu.com and mark your message for the attention of the Data Protection Officer. Address: Nairobi, Kenya. You may also complain to Kenya's Office of the Data Protection Commissioner (ODPC).",
      },
      {
        type: "link",
        label: "Office of the Data Protection Commissioner",
        href: "https://www.odpc.go.ke/",
      },
    ],
  },
  {
    title: "3. Personal data we collect",
    blocks: [
      {
        type: "lead",
        label: "Information you provide",
        text: "Depending on how you use the Platform, we may collect:",
      },
      {
        type: "list",
        items: [
          "Account details such as your name, email address, and phone number; a profile photo if you upload one; and information returned when you choose Google sign-in.",
          "Campaign details such as title, story, goal, category, cover photo, and the Organizer's M-Pesa number for possible future disbursement. That number is stored privately and is not displayed on public Campaign pages.",
          "Donation details such as amount, donor name or anonymous choice, message, payment phone number used for an M-Pesa prompt, and transaction status or receipt returned by Safaricom.",
          "Messages, support requests, complaints, and other communications you send us.",
        ],
      },
      {
        type: "lead",
        label: "Information collected automatically",
        text: "Platform security logs may contain access times, errors, and security events. Lovable's visitor analytics collects the page, referral source, country, browser, operating system, device type, visit duration, page speed, errors, and clicks or link interactions as described in Section 9. Lovable analytics does not retain visitors' IP addresses or identify them.",
      },
      {
        type: "paragraph",
        text: "Safaricom may return payment confirmation information through the M-Pesa integration. Harambee Yetu does not collect national ID numbers, passport numbers, biometric data, or payment-card details through the Platform. The current payment integration is in sandbox test mode; see the Terms of Service.",
      },
    ],
  },
  {
    title: "4. Lawful bases for processing",
    blocks: [
      {
        type: "lead",
        label: "Contractual necessity",
        text: "To create and manage Accounts and Campaigns, provide Platform features, and process or record a payment when the payment flow is available.",
      },
      {
        type: "lead",
        label: "Legitimate interests",
        text: "To prevent fraud, keep the Platform secure, understand service performance, improve features, and build community through the donor leaderboard, where those interests do not override your rights.",
      },
      {
        type: "lead",
        label: "Legal obligation",
        text: "To comply with Kenyan law and lawful requests from courts, law enforcement, the Kenya Revenue Authority, or the ODPC.",
      },
      {
        type: "lead",
        label: "Consent",
        text: "Where we ask for consent, such as for marketing communications, you may withdraw it by contacting us. Withdrawal does not affect processing that occurred before it was withdrawn. You may object to processing based on legitimate interests; we will consider your objection and respond as required by law.",
      },
    ],
  },
  {
    title: "5. How we use your data",
    blocks: [
      {
        type: "list",
        items: [
          "To operate the Platform, create and manage Accounts and Campaigns, show Campaign updates, and associate confirmed payments with a Campaign.",
          "To authenticate sign-in, protect Accounts, and communicate about account activity or support requests.",
          "To request and verify M-Pesa payments through Safaricom. The current integration is configured for sandbox testing; Organizer-specific direct payments and payouts are not available yet.",
          "To investigate fraud, misrepresentation, money laundering, and security incidents, and to comply with legal requirements.",
          "To display a public donor leaderboard. Non-anonymous contributions may display the donor name and total; anonymous contributions are counted and display as Anonymous. Leaderboard inclusion is part of using the donation feature and cannot be opted out of.",
          "To understand site use in aggregate, find errors or performance problems, and improve the Platform. We do not use this information for profiling or automated decisions that have legal or similarly significant effects.",
        ],
      },
      {
        type: "paragraph",
        text: "Campaign updates are displayed on their Campaign pages. We do not currently send campaign-update alert emails through the Platform. We do not send marketing communications without your consent.",
      },
    ],
  },
  {
    title: "6. When we share data",
    blocks: [
      {
        type: "paragraph",
        text: "We do not sell, rent, or trade personal data for commercial purposes. We share it only as necessary to provide the Platform, respond to lawful requests, or protect Users and the Platform.",
      },
      {
        type: "list",
        items: [
          "Safaricom PLC receives the payment information needed to process or confirm an M-Pesa prompt, such as the payment phone number, amount, and transaction details. Its own privacy policy applies to its processing.",
          "Lovable Cloud provides Platform hosting, authentication, database, and storage services and processes data for us to operate the service.",
          "If you choose Google sign-in, Google processes the information needed to authenticate you under its own privacy terms.",
          "We may provide relevant information to courts, law enforcement, the Kenya Revenue Authority, the ODPC, or other authorities when legally required or reasonably necessary to prevent fraud or criminal conduct.",
          "Where a Campaign is suspected or found to be fraudulent, we may share relevant Organizer identity, contact, M-Pesa, and transaction details with authorities. Organizers agree to this disclosure where permitted by law.",
          "If Harambee Yetu undergoes a merger, acquisition, restructuring, or asset sale, data may transfer to a successor. We will provide notice where required.",
        ],
      },
      {
        type: "paragraph",
        text: "We do not display an Organizer's M-Pesa number publicly. Anonymous donor details are not displayed on public Campaign pages or as a named leaderboard entry.",
      },
    ],
  },
  {
    title: "7. Storage, security and retention",
    blocks: [
      {
        type: "paragraph",
        text: "Account, Campaign, and payment records are stored through Lovable Cloud services. Data may be processed in locations where those services operate; we take steps to handle it in accordance with Kenyan data-protection law. When you sign in, browser storage is used to maintain your authentication session.",
      },
      {
        type: "list",
        items: [
          "HTTPS/TLS encryption for data in transit.",
          "Authentication controls and access restrictions for account and Campaign information.",
          "Regular review of security practices.",
        ],
      },
      {
        type: "paragraph",
        text: "No transmission or storage method is completely secure. If a breach is likely to create a risk to your rights and freedoms, we will notify you and the ODPC as required by law.",
      },
      {
        type: "lead",
        label: "Retention periods",
        text: "Account data is retained for the life of the Account and up to two years after closure; transaction records for at least seven years; Campaign data for three years after a Campaign closes; and usage and log data for up to 12 months. Data subject to a legal hold is retained until the matter is resolved. When retention is no longer required, we securely delete or anonymise data.",
      },
    ],
  },
  {
    title: "8. Your rights",
    blocks: [
      {
        type: "paragraph",
        text: "Under the Data Protection Act, 2019, you may ask to access your personal data and learn how it is used or shared; correct inaccurate or incomplete data; request erasure where the law permits; restrict processing while a dispute is resolved; receive data you provided in a structured, commonly used, machine-readable format; object to processing based on legitimate interests; and withdraw consent where consent is the basis. We will respond within applicable legal timeframes. Some data, including transaction records, may need to be kept where required by law.",
      },
      {
        type: "paragraph",
        text: "To exercise a right or complain about our handling of your data, contact legal@harambee-yetu.com or lodge a complaint with the ODPC.",
      },
    ],
  },
  {
    title: "9. Cookies and visitor analytics",
    blocks: [
      {
        type: "paragraph",
        text: "Lovable visitor analytics is enabled on published pages. It records pages visited, referral source, country, browser, operating system, device type, time spent, page speed, errors, and clicks on buttons and links. The Platform does not currently send custom app events to analytics. Detailed analytics data is kept for 90 days; daily summaries are kept for one year.",
      },
      {
        type: "paragraph",
        text: "Lovable analytics uses no cookies, stores nothing on your device, does not retain your IP address, and does not identify you. We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal. We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and doesn't identify you.",
      },
      {
        type: "paragraph",
        text: "Lovable collects this data for us.",
      },
      {
        type: "link",
        label: "Lovable's privacy policy",
        href: "https://lovable.dev/privacy",
      },
      {
        type: "paragraph",
        text: "Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days. When you sign in, authentication uses browser storage to keep your session active. We do not use advertising or behavioural-tracking cookies.",
      },
    ],
  },
  {
    title: "10. Children and minors",
    blocks: [
      {
        type: "paragraph",
        text: "The Platform is not intended for people under 18. A person under 18 must not use the Platform, create an Account, start a Campaign, or donate without a parent's or legal guardian's consent and supervision. If we learn that we collected a minor's data without required consent, we will take steps to delete it. Parents or guardians may contact legal@harambee-yetu.com.",
      },
    ],
  },
  {
    title: "11. Changes to this Policy",
    blocks: [
      {
        type: "paragraph",
        text: "We may update this Policy to reflect changes in our practices, the Platform, or law. For material changes that significantly affect your rights or how we use data, we will provide at least 14 days' notice through the Platform and, where possible, by email. For minor changes, we will update the effective date. Continued use after a change takes effect means acceptance. If you disagree, stop using the Platform and may request Account deletion, subject to legal retention duties.",
      },
      {
        type: "lead",
        label: "Effective date",
        text: "23 November 2026. This Policy is based on applicable Kenyan law and is not legal advice. Seek independent legal advice if you have specific concerns about your data rights.",
      },
    ],
  },
];