/**
 * Your House: site data. Edit this file to change listings and contact details.
 *
 * MEDIA: every photo registered once by id (src, thumb, lqip = tiny blurred preview, alt, cap).
 * PROJECTS: the listings, in the order they appear on the site. chips starting with "Sample"
 * mark a listing whose photo is real (a Your House reel) but whose details are placeholders.
 * region drives the type filter on the Properties page. pin is an approximate [lat, lon] for the map.
 */
window.YH_MEDIA = {
  "hazmieh": {
    "src": "assets/media/hazmieh.webp",
    "thumb": "assets/media/hazmieh.webp",
    "width": 840,
    "height": 1167,
    "alt": "Top-floor living room in Hazmieh with a sloped glass wall",
    "cap": "Living room",
    "lqip": "data:image/webp;base64,UklGRoAAAABXRUJQVlA4IHQAAAAQBACdASoUABwAPu1kqE2ppaOiMAgBMB2JaQAAB9tY3/r+eamtNNuDyAD+FGtqQ9H+Y8JFTVJZwLpMdHPRsamkZOG8A3xvALzVji9O6/DSniC/7pCg71ztpOtc3kwN1q+Rpl0LWfvNrd9Yn6QmN5TbAoAAAA=="
  },
  "living-red": {
    "src": "assets/media/living-red.webp",
    "thumb": "assets/media/living-red.webp",
    "width": 840,
    "height": 1167,
    "alt": "Open living room with a fireplace wall and a red leather sofa",
    "cap": "Living room",
    "lqip": "data:image/webp;base64,UklGRuQAAABXRUJQVlA4INgAAADQBQCdASoUABwAPu1sqU8ppiOiMBgIATAdiWQAsR9PegPoGtJZcbn/nNzvPZsVE+rpjGTdD8cAAP6LU3mul7IiE3pb5vqMA7RWtLqjKXtjEwTUbmUvaSvFnSITrrbAf3E6K8fLZgq7PyROIVIBZ2WoTIDKDl0CAnSNzVt+C1MS1wyZa+B5CgsOKpQDuDTeboOMwaAbuT8xEvtbn5zrO8bzxuK8e9zjIB+OyxKZvxdNQN7ulRm29YHp0WiWGlDx4+t4baOji8NqcKPNcCAGCJqSWShxSgwSQAA="
  },
  "terrace": {
    "src": "assets/media/terrace.webp",
    "thumb": "assets/media/terrace.webp",
    "width": 840,
    "height": 1167,
    "alt": "Glazed terrace above a green valley",
    "cap": "Terrace",
    "lqip": "data:image/webp;base64,UklGRqAAAABXRUJQVlA4IJQAAABwBACdASoUABwAPu1gqE2ppaOiMAgBMB2JQBfnAtvK6aBcS5pVuezokDUsAAD5pMKQGWub1RaitFPnwaSbOrHmSUsV84W86EpdeLSBRilQUOjooA2qQ6tSUdDZifRzNyF2Mkx7XKeBSSdrp2ackp9qkR+otPlSNJ+8Ecry00dUXpCGjG/wmIGEOvrW7K6iF4uikhgA"
  },
  "living-tv": {
    "src": "assets/media/living-tv.webp",
    "thumb": "assets/media/living-tv.webp",
    "width": 840,
    "height": 1167,
    "alt": "Furnished salon with cove lighting",
    "cap": "Salon",
    "lqip": "data:image/webp;base64,UklGRvIAAABXRUJQVlA4IOYAAABQBQCdASoUABwAPu1qsFAppaSiqAqpMB2JZgCdMoR5adFhlyLVI7xyQbfoCZxZ8A7SlwAA/lLcNHyd47MtIYH59Gr3m80jA+J6o49pQAq3bt0szNJ05RjH9i7/3OBvPSTSF3V/zolgOb0pgys1ZKvYC1WbwUETqt9QRCeMum2iVvJ41Z6lVc66s3YQVLb0sPMXAHrwGyJXZ0aXVWeypajIj1Vbm4B2qJ81BGkq89MrQGbuDUxvvlFMqYugwCg/x9Jw3AfreHaJtZCt6CIOtnDwFfefnunuSXeqIx94fWDENnB5DAAAAA=="
  },
  "living-grey": {
    "src": "assets/media/living-grey.webp",
    "thumb": "assets/media/living-grey.webp",
    "width": 840,
    "height": 1167,
    "alt": "Bright living room with tall windows",
    "cap": "Living room",
    "lqip": "data:image/webp;base64,UklGRqoAAABXRUJQVlA4IJ4AAABQBQCdASoUABwAPu1srVEppiQiqAqpMB2JZwC/7DMd5unOmIq0436i4063GjbAcIu40AAA/p7D78sPc79RRfuqzW0fiaXmhmwMZlq2we6Fe4QsdPzLEGVZfWD2jT2yLd9TuePZiYhY34eOXLLejt2dePrWHCXuGWd2NlaHkv2lgWcBlu85pI/ZIbqoM/IHp3h/4NtivuJhyYsoYc4AAA=="
  },
  "duplex": {
    "src": "assets/media/duplex.webp",
    "thumb": "assets/media/duplex.webp",
    "width": 840,
    "height": 1167,
    "alt": "Double-height living room of a duplex",
    "cap": "Double-height living room",
    "lqip": "data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAAAQBQCdASoUABwAPulmqU2pJiQiMBgMASAdCWUAuwAPRlBN106kG257VDQPo5f1ogjgAP0fdE5RAJE2QE3UaS96VY94rehXRwdXFcatwJNYYidgC0+GTU9To87kKcj5xry4qK0DFe6mcDajFFFX5ikV27owo8dlez5AAA=="
  },
  "balcony": {
    "src": "assets/media/balcony.webp",
    "thumb": "assets/media/balcony.webp",
    "width": 840,
    "height": 1167,
    "alt": "Decked terrace looking over the coast and the sea",
    "cap": "Terrace",
    "lqip": "data:image/webp;base64,UklGRoYAAABXRUJQVlA4IHoAAAAQBQCdASoUABwAPu1oq08ppiOiMBgIATAdiWMAveH/4FDebr6s8lk6mYfTjUjEYTswAPs9b/izCsBSBdZLmySeZ7z8AlRvyypX8bg5ifYJe1zP60KHgvdfZwpGmpoxsuptO8fM513iaYHtGdPKA32ctr9yweHFv87YAA=="
  },
  "white-room": {
    "src": "assets/media/white-room.webp",
    "thumb": "assets/media/white-room.webp",
    "width": 840,
    "height": 1167,
    "alt": "Newly finished room with a lit ceiling",
    "cap": "Reception",
    "lqip": "data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAACwBACdASoUABwAPuVgo02pJaMiMAwBIByJZwDOOBS+QFZDMSSxDTpYgYZCLBUIAO1Apes1cFqL5F9yrIIuQi5ZgBbh3b9qtJaj/iYSoXTj4qj72fC743kcCK9zodkBDzAAAA=="
  },
  "city": {
    "src": "assets/media/city.webp",
    "thumb": "assets/media/city.webp",
    "width": 840,
    "height": 1167,
    "alt": "Hillside town under a blue sky",
    "cap": "",
    "lqip": "data:image/webp;base64,UklGRtQAAABXRUJQVlA4IMgAAABQBQCdASoUABwAPu1iqU2ppaOiMAgBMB2JZACdABu2U6WIEkVjQwvd/5PMsjGYpz3DbeAA/sv2Dz2tfPUx5+3C/TGQNEa/ULmWxRIevBM2p7VCKZW/4P7hWrvfC2XEzibNfPAU2xBJbfvq2gFnqh81JCWqJW8ExX652vqMXKHG87+J9+gDoJzU6OLA31Fw8aTiNahIK4X41EbBjwDs6sBuMrzxnh07LVfzu78wMtqcHlfrCzF9Mxx8+8eyzUWXGmypJ4r8dgAAAA=="
  }
};

window.YH_PROJECTS = [
  {
    "slug": "top-floor-hazmieh",
    "region": "Apartments",
    "title": "Top-floor apartment with a skyline view",
    "location": "Hazmieh",
    "type": "Apartment",
    "summary": "A top-floor home in Hazmieh with a sloped wall of glass that opens the living room to the city.",
    "description": [
      "A top-floor home in Hazmieh with a sloped wall of glass that opens the living room to the city.",
      "Location and details as posted by Your House. Price and sizes on request."
    ],
    "stats": [
      [
        "For sale",
        "status"
      ],
      [
        "Apartment",
        "type"
      ],
      [
        "Hazmieh",
        "location"
      ],
      [
        "On request",
        "price"
      ]
    ],
    "facts": [
      [
        "Type",
        "Apartment"
      ],
      [
        "Status",
        "For sale"
      ],
      [
        "Price",
        "On request"
      ],
      [
        "Reference",
        "YH-101"
      ]
    ],
    "highlights": [
      "Sloped glass facade",
      "Dark stone floor",
      "City view"
    ],
    "chips": [
      "For sale",
      "Sloped glass facade",
      "Dark stone floor"
    ],
    "heroId": "hazmieh",
    "coverId": "hazmieh",
    "rowId": "hazmieh",
    "gallery": [
      {
        "id": "hazmieh",
        "cat": "exteriors"
      }
    ],
    "pin": [
      33.853,
      35.535
    ],
    "map": "https://www.google.com/maps/search/?api=1&query=Hazmieh+Lebanon"
  },
  {
    "slug": "open-living",
    "region": "Apartments",
    "title": "Family apartment with an open living room",
    "location": "Lebanon",
    "type": "Apartment",
    "summary": "A wide open living room with a fireplace wall, a dining area and room for the whole family.",
    "description": [
      "A wide open living room with a fireplace wall, a dining area and room for the whole family.",
      "This is a sample listing: the photo is from a Your House reel, and the details will be replaced with the real ones."
    ],
    "stats": [
      [
        "For sale",
        "status"
      ],
      [
        "Apartment",
        "type"
      ],
      [
        "Lebanon",
        "location"
      ],
      [
        "On request",
        "price"
      ]
    ],
    "facts": [
      [
        "Type",
        "Apartment"
      ],
      [
        "Status",
        "For sale"
      ],
      [
        "Price",
        "On request"
      ],
      [
        "Reference",
        "YH-104"
      ]
    ],
    "highlights": [
      "Open plan",
      "Fireplace wall",
      "Dining area"
    ],
    "chips": [
      "Sample",
      "Open plan",
      "Fireplace wall"
    ],
    "heroId": "living-red",
    "coverId": "living-red",
    "rowId": "living-red",
    "gallery": [
      {
        "id": "living-red",
        "cat": "exteriors"
      }
    ]
  },
  {
    "slug": "valley-terrace",
    "region": "Apartments",
    "title": "Apartment with a glazed terrace and valley view",
    "location": "Lebanon",
    "type": "Apartment",
    "summary": "Sliding glass along the whole living room, opening onto a terrace above a green valley.",
    "description": [
      "Sliding glass along the whole living room, opening onto a terrace above a green valley.",
      "This is a sample listing: the photo is from a Your House reel, and the details will be replaced with the real ones."
    ],
    "stats": [
      [
        "For sale",
        "status"
      ],
      [
        "Apartment",
        "type"
      ],
      [
        "Lebanon",
        "location"
      ],
      [
        "On request",
        "price"
      ]
    ],
    "facts": [
      [
        "Type",
        "Apartment"
      ],
      [
        "Status",
        "For sale"
      ],
      [
        "Price",
        "On request"
      ],
      [
        "Reference",
        "YH-106"
      ]
    ],
    "highlights": [
      "Glazed terrace",
      "Valley view",
      "Wood floor"
    ],
    "chips": [
      "Sample",
      "Glazed terrace",
      "Valley view"
    ],
    "heroId": "terrace",
    "coverId": "terrace",
    "rowId": "terrace",
    "gallery": [
      {
        "id": "terrace",
        "cat": "exteriors"
      }
    ]
  },
  {
    "slug": "furnished-salon",
    "region": "Apartments",
    "title": "Furnished apartment with a formal salon",
    "location": "Lebanon",
    "type": "Apartment",
    "summary": "A furnished apartment with a formal salon, a sitting corner and soft cove lighting.",
    "description": [
      "A furnished apartment with a formal salon, a sitting corner and soft cove lighting.",
      "This is a sample listing: the photo is from a Your House reel, and the details will be replaced with the real ones."
    ],
    "stats": [
      [
        "For sale",
        "status"
      ],
      [
        "Apartment",
        "type"
      ],
      [
        "Lebanon",
        "location"
      ],
      [
        "On request",
        "price"
      ]
    ],
    "facts": [
      [
        "Type",
        "Apartment"
      ],
      [
        "Status",
        "For sale"
      ],
      [
        "Price",
        "On request"
      ],
      [
        "Reference",
        "YH-103"
      ]
    ],
    "highlights": [
      "Furnished",
      "Cove lighting",
      "Salon and sitting room"
    ],
    "chips": [
      "Sample",
      "Furnished",
      "Cove lighting"
    ],
    "heroId": "living-tv",
    "coverId": "living-tv",
    "rowId": "living-tv",
    "gallery": [
      {
        "id": "living-tv",
        "cat": "exteriors"
      }
    ]
  },
  {
    "slug": "chalets-faqra",
    "region": "Chalets",
    "title": "Chalets in a compound",
    "location": "Faqra, Kfardebian",
    "type": "Chalet",
    "summary": "Chalets inside a compound in a prime location in Faqra, Kfardebian, with a shared pool and common areas.",
    "description": [
      "Chalets inside a compound in a prime location in Faqra, Kfardebian, with a shared pool and common areas.",
      "Location and details as posted by Your House. Price and sizes on request."
    ],
    "stats": [
      [
        "For sale",
        "status"
      ],
      [
        "Chalet",
        "type"
      ],
      [
        "Faqra, Kfardebian",
        "location"
      ],
      [
        "On request",
        "price"
      ]
    ],
    "facts": [
      [
        "Type",
        "Chalet"
      ],
      [
        "Status",
        "For sale"
      ],
      [
        "Price",
        "On request"
      ],
      [
        "Reference",
        "YH-102"
      ]
    ],
    "highlights": [
      "Compound",
      "Shared pool",
      "Common areas"
    ],
    "chips": [
      "For sale",
      "Compound",
      "Shared pool"
    ],
    "heroId": "",
    "coverId": "",
    "rowId": "",
    "gallery": [],
    "pin": [
      33.995,
      35.81
    ],
    "map": "https://www.google.com/maps/search/?api=1&query=Faqra+Kfardebian+Lebanon"
  },
  {
    "slug": "bright-modern",
    "region": "Apartments",
    "title": "Bright apartment with tall windows",
    "location": "Lebanon",
    "type": "Apartment",
    "summary": "A calm, bright living room with tall windows on two sides.",
    "description": [
      "A calm, bright living room with tall windows on two sides.",
      "This is a sample listing: the photo is from a Your House reel, and the details will be replaced with the real ones."
    ],
    "stats": [
      [
        "For sale",
        "status"
      ],
      [
        "Apartment",
        "type"
      ],
      [
        "Lebanon",
        "location"
      ],
      [
        "On request",
        "price"
      ]
    ],
    "facts": [
      [
        "Type",
        "Apartment"
      ],
      [
        "Status",
        "For sale"
      ],
      [
        "Price",
        "On request"
      ],
      [
        "Reference",
        "YH-105"
      ]
    ],
    "highlights": [
      "Tall windows",
      "Corner living room",
      "Furnished"
    ],
    "chips": [
      "Sample",
      "Tall windows",
      "Corner living room"
    ],
    "heroId": "living-grey",
    "coverId": "living-grey",
    "rowId": "living-grey",
    "gallery": [
      {
        "id": "living-grey",
        "cat": "exteriors"
      }
    ]
  },
  {
    "slug": "double-height-duplex",
    "region": "Duplexes",
    "title": "Duplex with double-height windows",
    "location": "Lebanon",
    "type": "Duplex",
    "summary": "Two levels joined by a double-height living room and a wall of windows.",
    "description": [
      "Two levels joined by a double-height living room and a wall of windows.",
      "This is a sample listing: the photo is from a Your House reel, and the details will be replaced with the real ones."
    ],
    "stats": [
      [
        "For sale",
        "status"
      ],
      [
        "Duplex",
        "type"
      ],
      [
        "Lebanon",
        "location"
      ],
      [
        "On request",
        "price"
      ]
    ],
    "facts": [
      [
        "Type",
        "Duplex"
      ],
      [
        "Status",
        "For sale"
      ],
      [
        "Price",
        "On request"
      ],
      [
        "Reference",
        "YH-107"
      ]
    ],
    "highlights": [
      "Two levels",
      "Double-height living room",
      "Open view"
    ],
    "chips": [
      "Sample",
      "Two levels",
      "Double-height living room"
    ],
    "heroId": "duplex",
    "coverId": "duplex",
    "rowId": "duplex",
    "gallery": [
      {
        "id": "duplex",
        "cat": "exteriors"
      }
    ]
  },
  {
    "slug": "sea-view-terrace",
    "region": "Apartments",
    "title": "Sea-view apartment with a decked terrace",
    "location": "Lebanon",
    "type": "Apartment",
    "summary": "A covered, decked terrace looking over the coast and the sea.",
    "description": [
      "A covered, decked terrace looking over the coast and the sea.",
      "This is a sample listing: the photo is from a Your House reel, and the details will be replaced with the real ones."
    ],
    "stats": [
      [
        "For sale",
        "status"
      ],
      [
        "Apartment",
        "type"
      ],
      [
        "Lebanon",
        "location"
      ],
      [
        "On request",
        "price"
      ]
    ],
    "facts": [
      [
        "Type",
        "Apartment"
      ],
      [
        "Status",
        "For sale"
      ],
      [
        "Price",
        "On request"
      ],
      [
        "Reference",
        "YH-108"
      ]
    ],
    "highlights": [
      "Sea view",
      "Decked terrace",
      "Covered balcony"
    ],
    "chips": [
      "Sample",
      "Sea view",
      "Decked terrace"
    ],
    "heroId": "balcony",
    "coverId": "balcony",
    "rowId": "balcony",
    "gallery": [
      {
        "id": "balcony",
        "cat": "exteriors"
      }
    ]
  },
  {
    "slug": "newly-finished",
    "region": "Apartments",
    "title": "Newly finished apartment, ready to move in",
    "location": "Lebanon",
    "type": "Apartment",
    "summary": "A newly finished apartment with a lit ceiling and large floor tiles, ready for its first owner.",
    "description": [
      "A newly finished apartment with a lit ceiling and large floor tiles, ready for its first owner.",
      "This is a sample listing: the photo is from a Your House reel, and the details will be replaced with the real ones."
    ],
    "stats": [
      [
        "For sale",
        "status"
      ],
      [
        "Apartment",
        "type"
      ],
      [
        "Lebanon",
        "location"
      ],
      [
        "On request",
        "price"
      ]
    ],
    "facts": [
      [
        "Type",
        "Apartment"
      ],
      [
        "Status",
        "For sale"
      ],
      [
        "Price",
        "On request"
      ],
      [
        "Reference",
        "YH-109"
      ]
    ],
    "highlights": [
      "New finishing",
      "Lit ceiling",
      "Large rooms"
    ],
    "chips": [
      "Sample",
      "New finishing",
      "Lit ceiling"
    ],
    "heroId": "white-room",
    "coverId": "white-room",
    "rowId": "white-room",
    "gallery": [
      {
        "id": "white-room",
        "cat": "exteriors"
      }
    ]
  }
];

window.YH_CONTACT = {
  "whatsapp": "96181008022",
  "phones": [
    {
      "display": "+961 81 008 022",
      "wa": "96181008022",
      "tel": "+96181008022"
    }
  ],
  "offices": [
    {
      "name": "Beirut",
      "place": "Hazmieh, Lebanon",
      "map": "https://www.google.com/maps/search/?api=1&query=Hazmieh+Lebanon"
    },
    {
      "name": "Dubai",
      "place": "United Arab Emirates",
      "map": "https://www.google.com/maps/search/?api=1&query=Dubai"
    }
  ],
  "instagram": "yourhouse_lb"
};
