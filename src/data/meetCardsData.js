// Meet your orthodontist (#meet): the swipeable card deck, top card first.
// Each card's colours come from its position (.sk:nth-child(n) in MeetOrthodontist.css).
// icon: the inside of a 24x24 stroked icon (MeetOrthodontist/components/CardDeck.js draws the <svg>)
export const meetCardsData = [
  {
    title: "Education",
    subtitle: "Where she trained",
    icon: (
      <>
        <path d="M2 9l10-5 10 5-10 5z" />
        <path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" />
      </>
    ),
    items: [
      "MDS Orthodontics, JSS Dental College, Mysuru (2024–27, ongoing)",
      "BDS with Distinction, SDM College of Dental Sciences, Dharwad (2018–23)",
    ],
  },
  {
    title: "Awards",
    subtitle: "Recognition",
    icon: (
      <>
        <circle cx="12" cy="15" r="6" />
        <path d="M8.5 3h7l-2 7h-3zM12 12.5l.9 1.8 2 .3-1.4 1.4.3 2-1.8-.9-1.8.9.3-2-1.4-1.4 2-.3z" />
      </>
    ),
    items: [
      "BDS Gold Medalist in Periodontology; RGUHS University Rank Holder in Oral Pathology",
      'First prize, IDA scientific poster (2024); featured by Colgate-Palmolive India as an "Outstanding MDS Student" (2025)',
    ],
  },
  {
    title: "Training",
    subtitle: "Skills & certificates",
    icon: (
      <>
        <path d="M14 4l6 6-9 9H5v-6z" />
        <path d="M12 6l6 6" />
      </>
    ),
    items: [
      "MBT and Begg techniques, Twin Block and functional appliances",
      "Certified in Twin Block Therapy, Pitts Pinnacle series and digital dentistry",
    ],
  },
  {
    title: "Community",
    subtitle: "Giving back",
    icon: (
      <path d="M12 21s-7-4.5-9-9.5C1.5 7.5 4 4 7.5 4c2 0 3.5 1.2 4.5 2.7C13 5.2 14.5 4 16.5 4 20 4 22.5 7.5 21 11.5 19 16.5 12 21 12 21z" />
    ),
    items: ["Rural dental camps in Bihar and Karnataka", "School oral-health programmes in Mysuru"],
  },
];
