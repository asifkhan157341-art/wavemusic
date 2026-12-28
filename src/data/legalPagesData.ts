export interface LegalSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalPageContent {
  slug: string;
  title: string;
  effectiveDate: string;
  intro: string;
  sections: LegalSection[];
}

export const LEGAL_PAGES_MAP: Record<string, LegalPageContent> = {
  "end-user-agreement": {
    slug: "end-user-agreement",
    title: "Wave Music Terms of Use",
    effectiveDate: "Effective as of 12 June 2026",
    intro:
      "Please read these Terms and Conditions of Use carefully before using Wave Music's web player, desktop PWA, or companion informational websites (collectively, the \"Wave Services\"). Wave Music is a 100% free, ad-free audio streaming experience built for personal, non-commercial listening.",
    sections: [
      {
        id: "eligibility",
        heading: "1. Using the Wave Service",
        paragraphs: [
          "Wave Music provides instant access to streaming music playback, synced lyrics, personal playlists, and discovery mixes completely free of charge without paid tiers or subscription fees.",
          "By accessing or signing into Wave Music, you agree to use the service strictly for personal, lawful, non-commercial enjoyment.",
        ],
      },
      {
        id: "audio-content",
        heading: "2. Content & Third-Party Audio Streams",
        paragraphs: [
          "Wave Music indexes publicly available music metadata and streams through third-party media CDNs and catalog providers. All track titles, album art, compositions, and recordings remain the property of their respective copyright holders.",
        ],
      },
      {
        id: "accounts",
        heading: "3. Your Wave Account",
        paragraphs: [
          "When you create or sync a Wave Music profile, your playlists, liked songs, and listening history are synced so your experience follows you seamlessly between the web player and Wave Legal/Account portals.",
        ],
      },
      {
        id: "limitations",
        heading: "4. Service Availability & Updates",
        paragraphs: [
          "We continually refine search accuracy, cross-language discovery, and playback stability. Features may be added, modified, or retired at any time as the platform evolves.",
        ],
      },
    ],
  },
  "intellectual-property-policy": {
    slug: "intellectual-property-policy",
    title: "Wave Music Intellectual Property Policy",
    effectiveDate: "Effective as of 12 June 2026",
    intro:
      "Wave Music respects the intellectual property rights of artists, songwriters, record labels, and brand owners, and expects our users and creators to do the same.",
    sections: [
      {
        id: "copyright",
        heading: "1. Respect for Copyright",
        paragraphs: [
          "All audio recordings, album covers, synced lyrics, trademarks, and brand assets referenced within Wave Music belong exclusively to their rightful owners and record labels.",
        ],
      },
      {
        id: "takedown",
        heading: "2. Copyright Infringement & Takedown Notices",
        paragraphs: [
          "If you are a copyright owner or authorised representative and believe metadata or stream references accessible via Wave Music infringe your copyright, contact us immediately with the following information:",
        ],
        bullets: [
          "Identification of the copyrighted work claimed to have been infringed.",
          "The exact track URL, ID, or search query where the content appears.",
          "Your full contact details (Name, Organisation, Email address).",
          "A good-faith statement confirming the use is not authorised by the rightsholder.",
        ],
      },
      {
        id: "contact",
        heading: "3. Designated Contact",
        paragraphs: [
          "Send all intellectual property inquiries to our review inbox at wave.music.app@gmail.com.",
        ],
      },
    ],
  },
  "privacy-policy": {
    slug: "privacy-policy",
    title: "Wave Privacy Policy",
    effectiveDate: "Effective as of 12 June 2026",
    intro:
      "At Wave Music, protecting your privacy is fundamental. Our service follows a transparent, zero-third-party-ad-tracking philosophy so you remain in full control of your listening data.",
    sections: [
      {
        id: "data-we-store",
        heading: "1. Local-First Browser Storage & Profile Sync",
        paragraphs: [
          "Preferences such as volume, repeat/shuffle state, custom playlists, liked tracks, and recent listening history are stored directly in your browser (localStorage and IndexedDB) and synced only when you choose to sign in with your Wave account.",
        ],
      },
      {
        id: "zero-ads",
        heading: "2. Zero Third-Party Advertising Trackers",
        paragraphs: [
          "Wave Music does not embed Google AdSense, Meta Pixel, third-party ad networks, or cross-site behavioural surveillance scripts.",
        ],
      },
      {
        id: "controls",
        heading: "3. Your Privacy Choices",
        paragraphs: [
          "You may clear local playback storage at any time via your browser settings, from our Wave Cookie Policy preferences panel, or by signing out of your Wave Account.",
        ],
      },
    ],
  },
  "user-guidelines": {
    slug: "user-guidelines",
    title: "Wave Music User Guidelines",
    effectiveDate: "Effective as of 25 February 2026",
    intro:
      "Hello! Welcome to the Wave Music User Guidelines (\"User Guidelines\") which apply when using Wave Music's websites, web player, Creator Studio, Emilia AI, and services that reference these User Guidelines (the \"Services\") including accessing any type of material, audio, lyrics, playlists, or content made available through those Services (\"Content\"). These User Guidelines are designed to ensure the Services stay enjoyable for everyone. In addition to these User Guidelines, content must adhere to the Wave Terms and Conditions of Use, Privacy Policy, and Creator Upload Policies (\"Platform Rules\").",
    sections: [
      {
        id: "updates-and-enforcement",
        heading: "1. Updates & Enforcement",
        paragraphs: [
          "We may update these User Guidelines and the Platform Rules from time to time — you can find the latest version on our website.",
          "Violating the User Guidelines or Platform Rules may result in removal of any content or material you've contributed to the Services and/or termination or suspension of your account. We try to make the Services broadly available to everyone, but you cannot use our Services if we've previously terminated your account on any of our Services. We also prohibit attempts to circumvent prior enforcement actions, including through the creation of new accounts.",
        ],
      },
      {
        id: "not-permitted",
        heading: "2. What Is Not Permitted",
        paragraphs: [
          "The following is not permitted for any reason whatsoever in relation to the Services and the material or content made available through the Services, or any part thereof:",
        ],
        bullets: [
          "Reverse-engineering, decompiling, disassembling, modifying, or creating derivative works, except where such restriction is expressly prohibited by applicable law. If applicable law allows you to decompile any part of the Services or Content where required in order to obtain the information necessary to create an independent program that can be operated with the Services or with another program, the information you obtain from such activities (a) may only be used for the foregoing objective, (b) may not be disclosed or communicated without Wave Music's prior written consent to any third party to whom it is not necessary to disclose or communicate in order to achieve that objective, and (c) may not be used to create any software or service that is substantially similar in its expression to any part of the Services or the Content;",
          "Copying, reproducing, redistributing, \"ripping,\" recording, transferring, performing, framing, linking to or displaying to the public, broadcasting, or making available to the public, or any other use which is not expressly permitted under the Agreements or applicable law, or which otherwise infringes intellectual property rights;",
          "Importing, uploading, or copying any local audio files or artwork that you do not have the legal right to import, upload, or copy in this way;",
          "Transferring copies of cached Content from an authorized Device to any other Device via any means;",
          "\"Crawling\" or \"scraping\", whether manually or by automated means, or otherwise using any automated means (including bots, scrapers, and spiders), to view, access or collect information, or using any part of the Services or Content to train a machine learning or AI model or otherwise ingesting Wave Music Content into an external machine learning or AI model;",
          "Selling, renting, sublicensing, leasing or other monetization except as expressly permitted under the Platform Rules;",
          "Selling a user account or playlist, or otherwise accepting or offering to accept any compensation, financial or otherwise, to influence the name of an account or playlist or the content included on an account or playlist;",
          "Artificially increasing play counts, like counts, or follow counts, artificially promoting Content, or other manipulation including by (i) using any bot, script or other automated process, (ii) providing or accepting any form of compensation (financial or otherwise), or (iii) any other means;",
          "Circumventing any technology used by Wave Music, its audio providers, or any third party, including any territorial, stream-token, rate-limit, or other content access restrictions;",
          "Circumventing or blocking service notices or creating or distributing tools designed to bypass platform authentication or playback limits;",
          "Removing or altering any copyright, trademark, artist attribution, or other intellectual property notices (including for the purpose of disguising or changing any indications of ownership or source);",
          "Deleting or altering any part of the Services or Content except as expressly permitted under the Platform Rules or, in the case of Content made available by another user, with such user's express consent; or",
          "Providing your password or session credentials to any other person or using any other person's username and password.",
        ],
      },
      {
        id: "respect-community",
        heading: "3. Respect Wave Music, Creators & Other Users",
        paragraphs: [
          "Please respect Wave Music, the owners of the material and content on the Services, and other users of the Services. Don't engage in any activity, post or upload any User Content, or register or use a username, which is or includes material that:",
        ],
        bullets: [
          "Is illegal, or intended to promote or commit an illegal act of any kind, including violations of intellectual property rights, privacy rights, publicity rights, or proprietary rights of Wave Music or a third party, or would violate any agreement to which you are a party, such as, by way of example and not limitation, an exclusive recording agreement or publishing agreement;",
          "Includes your password or purposely includes any other user's password or purposely includes personal data of third parties or is intended to solicit such personal data;",
          "Exposes confidential or proprietary information of a third party or personal information about yourself that is not intended to be broadcast to people around the world;",
          "Includes malicious content such as malware, Trojan horses, or viruses, or otherwise interferes with any user's access to the Wave Music Service;",
          "Impersonates or misrepresents your affiliation with Wave Music (including, for instance, by using Wave Music's copyrighted content, using the Wave Music logo without permission, or otherwise using Wave Music trademarks in a confusing manner), another user, artist, person, or entity, or is otherwise fraudulent, false, deceptive, or misleading;",
          "Involves the transmission of unsolicited mass mailings or other forms of spam, junk mail, chain letters, or automated batch uploads;",
          "Unauthorized commercial or sales activities, such as advertising, promotions, contests, sweepstakes, gambling, bookmaking, or pyramid schemes;",
          "Unauthorized linking to, referencing, or otherwise promoting commercial products or services, except as expressly authorized by Wave Music;",
          "Interferes with or in any way disrupts the Wave Music Service, tampers with, breaches, or attempts to probe, scan, or test for vulnerabilities in the Wave Music Service or Wave Music's computer systems, network, usage rules, stream proxy, or any of Wave Music's security components, authentication measures or any other protection measures applicable to the Wave Music Service, the Content or any part thereof;",
          "Conflicts with the Wave Terms and Conditions of Use, Privacy Policy, Cookie Policy, or any other terms or policies applicable to your use of any of the Services; or",
          "Has been removed from any of our services for a breach of our terms or policies, such as a prohibited track, episode or show. This includes content being created or repurposed to reconstitute or serve the same objective as previously removed Content.",
        ],
      },
      {
        id: "reporting",
        heading: "4. Reporting Violations & Contact",
        paragraphs: [
          "Notice broken audio, copyright infringement, misattributed album art, or a breach of these User Guidelines? Contact our review inbox at wave.music.app@gmail.com so our team can review and resolve it promptly.",
        ],
      },
    ],
  },
};
