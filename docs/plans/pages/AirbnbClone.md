---
kind: page
site: AirbnbClone
revision: 45
status: approved
source_ref: my-docs/specs/plan.md; my-website/figma/Home.png; my-website/figma/ListingDetail.png
facts_complete: true
open_questions: 0
---

# Website assembly plan

```page-spec
{
  "title": "Airbnb Clone",
  "locale": "en",
  "catalog": {
    "Navigation": {
      "codeHash": "95921e6abd1e083bd590ed2e81116d98dd26b18869fb0f75eca0ccc68d0ea34a",
      "cssHash": "dc82dd624bbf3f9cd6d53a8ddda461790cd3362f2b2f703fa52d914f40740955",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "71e6c1affa77015288e4d66e76cf9bb5535b8255d55132f384cfafc7ef841c6b"
    },
    "Button": {
      "codeHash": "61d3e06aac6d62371e682e3356ffc9dac8c4c7dcef93b99d24981482fee11bb6",
      "cssHash": "ace6379417612182afaba1d95c3113e25e300e105c4db131039ec08759ab9534",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "71e6c1affa77015288e4d66e76cf9bb5535b8255d55132f384cfafc7ef841c6b"
    },
    "Card": {
      "codeHash": "26889cc079c46c98581df6846a1142316efcd8ef5e44e55a6d4fd6aa732c3ec8",
      "cssHash": "f0cefd22ab789633477c0c9c98b69401e031e48b0df8076c7b950b34acc83683",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "71e6c1affa77015288e4d66e76cf9bb5535b8255d55132f384cfafc7ef841c6b"
    },
    "Tabs": {
      "codeHash": "989ae63895f66efb571accd9d890f4e12a0af618b7591062e3a558396caf7288",
      "cssHash": "53cc5288758bd2ac01085a7a3647a16e9df1ff9bb27cfcd29d2184f4d5ad22f7",
      "dependencyHash": "06e9100df48e831008060514654e67906ca46046d38151c937c9c43b9fe5188a",
      "tokensHash": "71e6c1affa77015288e4d66e76cf9bb5535b8255d55132f384cfafc7ef841c6b"
    },
    "Tag": {
      "codeHash": "6942312f4c3e594dccfb359cd3a1a35588dcb9cd3817995dc4db473ba9b3a74b",
      "cssHash": "a409b276e70a6b728991eadcc194764fd530b1abfbb1002bad4971885d816292",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "71e6c1affa77015288e4d66e76cf9bb5535b8255d55132f384cfafc7ef841c6b"
    },
    "Search": {
      "codeHash": "3585ebc4d94cf7b76f9482c4572b3b841e078b7f97db9d48947d18b17240eb39",
      "cssHash": "5310513f302f1713ef92aef04c8ca68982d09bd07d96bf9a38725cf8ec05da77",
      "dependencyHash": "0778067baa81a2b6b636b15bcb6f7db028bd535a783ef1ededc6fbf5c9485e3a",
      "tokensHash": "71e6c1affa77015288e4d66e76cf9bb5535b8255d55132f384cfafc7ef841c6b"
    },
    "TextInput": {
      "codeHash": "ea7aa66f550dfb462c51c3a8bba93d44925e424fd360d5579c01af4550d4561d",
      "cssHash": "390cc18d732cd02b6ca7808d86443abf2c24fc98af785fbd95a03823aeab00b2",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "71e6c1affa77015288e4d66e76cf9bb5535b8255d55132f384cfafc7ef841c6b"
    },
    "Icon": {
      "codeHash": "b1dea3d1ba435fed9971acfdfcfabc13406de26beaf0b48f038178cceeb3a525",
      "cssHash": "90618475f26ad96e8828c508cc9ea804b463da82c89814896a777d24834fe580",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "71e6c1affa77015288e4d66e76cf9bb5535b8255d55132f384cfafc7ef841c6b"
    },
    "IconButton": {
      "codeHash": "74a18609328cc083136d57b58a26fec89587b54e70de3fad5944bcb6487a9068",
      "cssHash": "a27e8a6f1ab6702d959f2edc200e965706d18d29a474486e29f47995835e56c8",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "71e6c1affa77015288e4d66e76cf9bb5535b8255d55132f384cfafc7ef841c6b"
    },
    "Text": {
      "codeHash": "2a88506cde27f72b11058e5c594ec5b05dc1068136ab2dd2059bc40fb6b15e6b",
      "cssHash": "ed92a717c15c7952dc0fb8aa226ca671455e0d433d621363d6dbb88095a435ee",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "71e6c1affa77015288e4d66e76cf9bb5535b8255d55132f384cfafc7ef841c6b"
    }
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "title": "Home",
      "evidence": "my-website/figma/Home.png; my-docs/specs/plan.md",
      "responsive": "Desktop 1440px; 4 stay cards in one row",
      "sections": [
        {
          "id": "header",
          "items": [
            {
              "id": "nav",
              "component": "Navigation",
              "props": {
                "variant": "full",
                "hasNotifications": true
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "hero",
          "items": [
            {
              "image": "start-your-trip-with-airbnb",
              "alt": "Start Your Trip with Airbnb",
              "id": "hero-bg"
            },
            {
              "id": "hero-title",
              "component": "Text",
              "props": {
                "as": "h1",
                "variant": "title",
                "tone": "inverted"
              },
              "children": [
                "Start Your Trip with Airbnb"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "service-tabs",
              "component": "Tabs",
              "props": {
                "items": [
                  {
                    "id": "all",
                    "label": "All",
                    "content": null,
                    "iconSrc": "typeall",
                    "iconAlt": "All"
                  },
                  {
                    "id": "homes",
                    "label": "Homes",
                    "content": null,
                    "iconSrc": "typehomes",
                    "iconAlt": "Homes"
                  },
                  {
                    "id": "hotels",
                    "label": "Hotels",
                    "content": null,
                    "iconSrc": "typehotels",
                    "iconAlt": "Hotels"
                  },
                  {
                    "id": "experience",
                    "label": "Experience",
                    "content": null,
                    "iconSrc": "typeexperiences",
                    "iconAlt": "Experience"
                  },
                  {
                    "id": "services",
                    "label": "Services",
                    "content": null,
                    "iconSrc": "typeservices",
                    "iconAlt": "Services"
                  }
                ],
                "defaultTab": "all",
                "variant": "tile"
              },
              "bindings": {
                "onTabChange": {
                  "name": "handleTabChange",
                  "purpose": "Select service tab; nothing else changes"
                }
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "hero-search",
              "component": "Navigation",
              "props": {
                "variant": "detailed",
                "searchFields": {
                  "where": "Search destinations",
                  "checkin": "Add dates",
                  "checkout": "Add dates",
                  "who": "Add guests"
                }
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "reservations-title",
          "items": [
            {
              "id": "reservations-title-text",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "Your reservations"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "reservations",
          "items": [
            {
              "id": "reservation-card-1",
              "component": "Card",
              "props": {
                "variant": "horizontal",
                "favorite": true
              },
              "children": [
                {
                  "id": "reservation-status-1",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary"
                  },
                  "children": [
                    "CANCELED"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "reservation-code-1",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Reservation code: XMPQKAPZ6D"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "reservation-card-2",
              "component": "Card",
              "props": {
                "variant": "horizontal",
                "favorite": true
              },
              "children": [
                {
                  "id": "reservation-status-2",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary"
                  },
                  "children": [
                    "CANCELED"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "reservation-code-2",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Reservation code: XMPQKAPZ6D"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "reservation-card-3",
              "component": "Card",
              "props": {
                "variant": "horizontal",
                "favorite": true
              },
              "children": [
                {
                  "id": "reservation-status-3",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary"
                  },
                  "children": [
                    "CANCELED"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "reservation-code-3",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Reservation code: XMPQKAPZ6D"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "reservation-card-4",
              "component": "Card",
              "props": {
                "variant": "horizontal",
                "favorite": true
              },
              "children": [
                {
                  "id": "reservation-status-4",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary"
                  },
                  "children": [
                    "CANCELED"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "reservation-code-4",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Reservation code: XMPQKAPZ6D"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "stay-title",
          "items": [
            {
              "id": "stay-title-text",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "Stay in Seoul"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-chips",
              "component": "Button",
              "props": {
                "variant": "secondary",
                "size": "s"
              },
              "children": [
                "Hotels"
              ],
              "bindings": {
                "onClick": {
                  "name": "handleChipClick",
                  "purpose": "Select chip; chip becomes selected"
                }
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-chip-motel",
              "component": "Button",
              "props": {
                "variant": "secondary",
                "size": "s"
              },
              "children": [
                "Motel"
              ],
              "bindings": {
                "onClick": {
                  "name": "handleChipClick",
                  "purpose": "Select chip; chip becomes selected"
                }
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-chip-guesthouse",
              "component": "Button",
              "props": {
                "variant": "secondary",
                "size": "s"
              },
              "children": [
                "Guesthouse"
              ],
              "bindings": {
                "onClick": {
                  "name": "handleChipClick",
                  "purpose": "Select chip; chip becomes selected"
                }
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-chip-resort",
              "component": "Button",
              "props": {
                "variant": "secondary",
                "size": "s"
              },
              "children": [
                "Resort"
              ],
              "bindings": {
                "onClick": {
                  "name": "handleChipClick",
                  "purpose": "Select chip; chip becomes selected"
                }
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "stay-cards",
          "items": [
            {
              "id": "stay-card-1",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": true
              },
              "children": [
                {
                  "id": "stay-heading-1",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Groveland, California"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-subtitle-1",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Yosemite National Park"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-dates-1",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Oct 23 - 28"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-price-1",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "$289 night"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-rating-1",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "★ 4.91"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "bindings": {
                "onFavorite": {
                  "name": "handleFavorite1",
                  "purpose": "Toggle heart icon; not saved after reload"
                }
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-card-2",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": true
              },
              "children": [
                {
                  "id": "stay-heading-2",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Groveland, California"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-subtitle-2",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Yosemite National Park"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-dates-2",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Oct 23 - 28"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-price-2",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "$289 night"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-rating-2",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "★ 4.91"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "bindings": {
                "onFavorite": {
                  "name": "handleFavorite2",
                  "purpose": "Toggle heart icon; not saved after reload"
                }
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-card-3",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": true
              },
              "children": [
                {
                  "id": "stay-heading-3",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Groveland, California"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-subtitle-3",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Yosemite National Park"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-dates-3",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Oct 23 - 28"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-price-3",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "$289 night"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-rating-3",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "★ 4.91"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "bindings": {
                "onFavorite": {
                  "name": "handleFavorite3",
                  "purpose": "Toggle heart icon; not saved after reload"
                }
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-card-4",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": true
              },
              "children": [
                {
                  "id": "stay-heading-4",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Groveland, California"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-subtitle-4",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Yosemite National Park"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-dates-4",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Oct 23 - 28"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-price-4",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "$289 night"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-rating-4",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "★ 4.91"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "bindings": {
                "onFavorite": {
                  "name": "handleFavorite4",
                  "purpose": "Toggle heart icon; not saved after reload"
                }
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-card-5",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": true
              },
              "children": [
                {
                  "id": "stay-heading-5",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Groveland, California"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-subtitle-5",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Yosemite National Park"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-dates-5",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Oct 23 - 28"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-price-5",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "$289 night"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-rating-5",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "★ 4.91"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "bindings": {
                "onFavorite": {
                  "name": "handleFavorite5",
                  "purpose": "Toggle heart icon; not saved after reload"
                }
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-card-6",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": true
              },
              "children": [
                {
                  "id": "stay-heading-6",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Groveland, California"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-subtitle-6",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Yosemite National Park"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-dates-6",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Oct 23 - 28"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-price-6",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "$289 night"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-rating-6",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "★ 4.91"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "bindings": {
                "onFavorite": {
                  "name": "handleFavorite6",
                  "purpose": "Toggle heart icon; not saved after reload"
                }
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-card-7",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": true
              },
              "children": [
                {
                  "id": "stay-heading-7",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Groveland, California"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-subtitle-7",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Yosemite National Park"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-dates-7",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Oct 23 - 28"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-price-7",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "$289 night"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-rating-7",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "★ 4.91"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "bindings": {
                "onFavorite": {
                  "name": "handleFavorite7",
                  "purpose": "Toggle heart icon; not saved after reload"
                }
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-card-8",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": true
              },
              "children": [
                {
                  "id": "stay-heading-8",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Groveland, California"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-subtitle-8",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Yosemite National Park"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-dates-8",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Oct 23 - 28"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-price-8",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "$289 night"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-rating-8",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "★ 4.91"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "bindings": {
                "onFavorite": {
                  "name": "handleFavorite8",
                  "purpose": "Toggle heart icon; not saved after reload"
                }
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-card-9",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": true
              },
              "children": [
                {
                  "id": "stay-heading-9",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Groveland, California"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-subtitle-9",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Yosemite National Park"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-dates-9",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Oct 23 - 28"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-price-9",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "$289 night"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-rating-9",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "★ 4.91"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "bindings": {
                "onFavorite": {
                  "name": "handleFavorite9",
                  "purpose": "Toggle heart icon; not saved after reload"
                }
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-card-10",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": true
              },
              "children": [
                {
                  "id": "stay-heading-10",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Groveland, California"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-subtitle-10",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Yosemite National Park"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-dates-10",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Oct 23 - 28"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-price-10",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "$289 night"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-rating-10",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "★ 4.91"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "bindings": {
                "onFavorite": {
                  "name": "handleFavorite10",
                  "purpose": "Toggle heart icon; not saved after reload"
                }
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-card-11",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": true
              },
              "children": [
                {
                  "id": "stay-heading-11",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Groveland, California"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-subtitle-11",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Yosemite National Park"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-dates-11",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Oct 23 - 28"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-price-11",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "$289 night"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-rating-11",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "★ 4.91"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "bindings": {
                "onFavorite": {
                  "name": "handleFavorite11",
                  "purpose": "Toggle heart icon; not saved after reload"
                }
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "stay-card-12",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": true
              },
              "children": [
                {
                  "id": "stay-heading-12",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Groveland, California"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-subtitle-12",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Yosemite National Park"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-dates-12",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Oct 23 - 28"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-price-12",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "$289 night"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-rating-12",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "★ 4.91"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "bindings": {
                "onFavorite": {
                  "name": "handleFavorite12",
                  "purpose": "Toggle heart icon; not saved after reload"
                }
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "inspiration-title",
          "items": [
            {
              "id": "inspiration-title-text",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "Inspiration for future getaways"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "inspiration-tabs",
              "component": "Tabs",
              "props": {
                "items": [
                  {
                    "id": "popular",
                    "label": "Popular",
                    "content": null
                  },
                  {
                    "id": "arts-culture",
                    "label": "Arts & culture",
                    "content": null
                  },
                  {
                    "id": "beach",
                    "label": "Beach",
                    "content": null
                  },
                  {
                    "id": "mountains",
                    "label": "Mountains",
                    "content": null
                  },
                  {
                    "id": "outdoors",
                    "label": "Outdoors",
                    "content": null
                  },
                  {
                    "id": "things-to-do",
                    "label": "Things to do",
                    "content": null
                  },
                  {
                    "id": "travel-tips",
                    "label": "Travel tips & inspiration",
                    "content": null
                  },
                  {
                    "id": "airbnb-friendly",
                    "label": "Airbnb-friendly apartments",
                    "content": null
                  }
                ],
                "defaultTab": "popular"
              },
              "bindings": {
                "onTabChange": {
                  "name": "handleInspirationTabChange",
                  "purpose": "Select inspiration tab; nothing else changes"
                }
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "inspiration-cards",
          "items": [
            {
              "id": "dest-washington",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-washington-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Washington"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-washington-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Apartment rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-west-palm",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-west-palm-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "West Palm Beach"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-west-palm-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Cottage rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-savannah",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-savannah-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Savannah"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-savannah-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Villa rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-manhattan",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-manhattan-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Manhattan"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-manhattan-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Vacation rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-kansas",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-kansas-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Kansas City"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-kansas-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Apartment rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-destin",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-destin-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Destin"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-destin-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "House rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-amsterdam",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-amsterdam-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Amsterdam"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-amsterdam-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Apartment rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-st-pete",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-st-pete-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "St. Petersburg"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-st-pete-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Cottage rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-vegas",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-vegas-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Las Vegas"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-vegas-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "House rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-cartagena",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-cartagena-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Cartagena"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-cartagena-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Villa rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-milan",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-milan-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Milan"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-milan-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Condo rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-pocono",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-pocono-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Pocono Mountains"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-pocono-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Monthly Rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-sacramento",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-sacramento-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Sacramento"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-sacramento-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Apartment rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-jersey",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-jersey-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Jersey City"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-jersey-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "House rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-broken-bow",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-broken-bow-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Broken Bow"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-broken-bow-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Cottage rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-osaka",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-osaka-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Osaka"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-osaka-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "House rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-sarasota",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-sarasota-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Sarasota"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-sarasota-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "House rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "inspiration-action",
          "items": [
            {
              "id": "show-more-btn",
              "component": "Button",
              "props": {
                "variant": "tertiary",
                "size": "s"
              },
              "children": [
                "Show more"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "footer",
          "items": [
            {
              "id": "footer-support-title",
              "component": "Text",
              "props": {
                "variant": "body"
              },
              "children": [
                "Support"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-1",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Help Center"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-2",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Get help with a safety issue"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-3",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "AirCover"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-4",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Travel insurance"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-5",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Anti-discrimination"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-6",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Disability support"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-7",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Cancellation options"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-8",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Report neighborhood concern"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-title",
              "component": "Text",
              "props": {
                "variant": "body"
              },
              "children": [
                "Hosting"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-1",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Airbnb your home"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-2",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Airbnb your hotel"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-3",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Airbnb your experience"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-4",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Airbnb your service"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-5",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "AirCover for Hosts"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-6",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Earnings Protection"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-7",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Hosting resources"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-8",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Community Center"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-9",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Hosting responsibly"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-10",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Airbnb-friendly apartments"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-11",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Join a free hosting class"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-12",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Find a co-host"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-13",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Refer a host"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-title",
              "component": "Text",
              "props": {
                "variant": "body"
              },
              "children": [
                "Airbnb"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-1",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "2026 Summer Release"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-2",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Newsroom"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-3",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Careers"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-4",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Investors"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-5",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Gift cards"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-6",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Airbnb.org emergency stays"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-bottom",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "© 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-locale",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "English (US)  ₩ KRW"
              ],
              "states": [
                "default"
              ]
            }
          ]
        }
      ],
      "layout": {
        "root": {
          "margin-inline": "auto",
          "overflow": "hidden",
          "max-width": "90%"
        },
        "hero": {
          "position": "relative",
          "min-height": "calc(var(--spacing) * 106)",
          "flex-direction": "column",
          "align-items": "center",
          "justify-content": "center",
          "overflow": "hidden",
          "gap": "calc(var(--spacing) * 3)",
          "padding-block": "calc(var(--spacing) * 8)",
          "display": "flex"
        },
        "reservations-title": {
          "display": "flex",
          "flex-direction": "column",
          "gap": "calc(var(--spacing) * 2)",
          "padding-block": "calc(var(--spacing) * 8)"
        },
        "reservations": {
          "display": "grid",
          "grid-template-columns": "repeat(4, 1fr)",
          "gap": "calc(var(--spacing) * 6)",
          "padding-block": "calc(var(--spacing) * 8)"
        },
        "stay-title": {
          "display": "flex",
          "flex-direction": "row",
          "gap": "calc(var(--spacing) * 4)",
          "padding-block": "calc(var(--spacing) * 8)",
          "align-items": "center"
        },
        "stay-cards": {
          "display": "grid",
          "grid-template-columns": "repeat(4, 1fr)",
          "gap": "calc(var(--spacing) * 6)",
          "padding-block": "calc(var(--spacing) * 8)"
        },
        "inspiration-title": {
          "display": "flex",
          "flex-direction": "column",
          "gap": "calc(var(--spacing) * 4)",
          "padding-block": "calc(var(--spacing) * 8)"
        },
        "inspiration-cards": {
          "display": "grid",
          "grid-template-columns": "repeat(6, 1fr)",
          "gap": "calc(var(--spacing) * 4)"
        },
        "inspiration-action": {
          "display": "flex",
          "justify-content": "center",
          "padding-block": "calc(var(--spacing) * 8)"
        },
        "footer": {
          "display": "grid",
          "grid-template-columns": "repeat(3, 1fr)",
          "gap": "calc(var(--spacing) * 8)",
          "padding-block": "calc(var(--spacing) * 8)",
          "margin-block": "calc(var(--spacing) * 8) 0"
        },
        "hero-bg": {
          "position": "absolute",
          "inset": "0",
          "height": "100%",
          "object-fit": "cover",
          "z-index": "-1",
          "width": "100%"
        }
      },
      "media": []
    },
    {
      "name": "ListingDetail",
      "path": "/stay",
      "title": "Detail",
      "evidence": "my-website/figma/ListingDetail.png; my-docs/specs/plan.md",
      "responsive": "Desktop 1440px; two-column layout",
      "sections": [
        {
          "id": "header",
          "items": [
            {
              "id": "nav",
              "component": "Navigation",
              "props": {
                "variant": "full",
                "hasNotifications": true
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "title-actions",
          "items": [
            {
              "id": "listing-title",
              "component": "Text",
              "props": {
                "as": "h1",
                "variant": "title"
              },
              "children": [
                "Kalani's guesthouse TAHAA"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "share-btn",
              "component": "Button",
              "props": {
                "variant": "tertiary",
                "size": "s"
              },
              "children": [
                "공유하기"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "save-btn",
              "component": "Button",
              "props": {
                "variant": "tertiary",
                "size": "s"
              },
              "children": [
                "저장"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "gallery",
          "items": [
            {
              "id": "gallery-main",
              "image": "listing-photo-1",
              "alt": "Main listing photo"
            },
            {
              "id": "gallery-top-left",
              "image": "listing-photo-2",
              "alt": "Listing photo 2"
            },
            {
              "id": "gallery-top-right",
              "image": "listing-photo-3",
              "alt": "Listing photo 3"
            },
            {
              "id": "gallery-bottom-left",
              "image": "listing-photo-4",
              "alt": "Listing photo 4"
            },
            {
              "id": "gallery-bottom-right",
              "group": true,
              "children": [
                {
                  "id": "gallery-img-5",
                  "image": "listing-photo-5",
                  "alt": "Listing photo 5"
                },
                {
                  "id": "gallery-view-all-btn",
                  "component": "Button",
                  "props": {
                    "variant": "tertiary",
                    "size": "s"
                  },
                  "children": [
                    "사진 모두 보기"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "listing-info",
          "items": [
            {
              "id": "listing-subtitle",
              "component": "Text",
              "props": {
                "variant": "body"
              },
              "children": [
                "Entire home in Gangneung-si, South Korea"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-capacity",
              "component": "Text",
              "props": {
                "variant": "body"
              },
              "children": [
                "4 guests · 2 bedrooms · 2 beds · 2 bathrooms"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "guest-favourite",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "gf-title",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Guest favourite"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "gf-subtitle",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "One of the most loved homes on Airbnb, according to guests"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "gf-rating",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "4.98 · 487 Reviews"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "highlight-1",
              "component": "Text",
              "props": {
                "variant": "body"
              },
              "children": [
                "Top 10% of homes"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "highlight-1-sub",
              "component": "Text",
              "props": {
                "variant": "body-sm",
                "tone": "secondary"
              },
              "children": [
                "This home is highly ranked based on ratings, reviews and reliability."
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "highlight-2",
              "component": "Text",
              "props": {
                "variant": "body"
              },
              "children": [
                "Near Anmok Beach"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "highlight-2-sub",
              "component": "Text",
              "props": {
                "variant": "body-sm",
                "tone": "secondary"
              },
              "children": [
                "A 10-minute drive to the beach."
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "highlight-3",
              "component": "Text",
              "props": {
                "variant": "body"
              },
              "children": [
                "Roomy home with a full kitchen"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "highlight-3-sub",
              "component": "Text",
              "props": {
                "variant": "body-sm",
                "tone": "secondary"
              },
              "children": [
                "A kitchen with a fridge, stove and microwave for your meals."
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "highlight-4",
              "component": "Text",
              "props": {
                "variant": "body"
              },
              "children": [
                "Guests praise the cleanliness"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "highlight-4-sub",
              "component": "Text",
              "props": {
                "variant": "body-sm",
                "tone": "secondary"
              },
              "children": [
                "Recent guests said this home was sparkling clean."
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "host-name",
              "component": "Text",
              "props": {
                "variant": "body"
              },
              "children": [
                "Hosted by 준구"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "host-badge",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Superhost · 6 years hosting"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "learn-more-btn",
              "component": "Button",
              "props": {
                "variant": "tertiary",
                "size": "s"
              },
              "children": [
                "Learn more about summaries"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "translation-notice",
              "component": "Text",
              "props": {
                "variant": "body-sm",
                "tone": "secondary"
              },
              "children": [
                "Some info has been automatically translated."
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "show-original-btn",
              "component": "Button",
              "props": {
                "variant": "tertiary",
                "size": "s"
              },
              "children": [
                "Show original"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "description-text",
              "component": "Text",
              "props": {
                "variant": "body"
              },
              "children": [
                "Inbyulgram | @stay_2572 Welcome to our cozy guesthouse in Gangneung! This entire home is perfect for families or groups looking for a comfortable stay near the beach."
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-show-more-btn",
              "component": "Button",
              "props": {
                "variant": "tertiary",
                "size": "s"
              },
              "children": [
                "Show more"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "bedrooms-title",
          "items": [
            {
              "id": "bedrooms-title-text",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "Where you'll sleep"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "bedrooms",
          "items": [
            {
              "id": "bedroom-1",
              "group": true,
              "children": [
                {
                  "id": "bedroom-1-image",
                  "image": "bedroom-1",
                  "alt": "Bedroom 1"
                },
                {
                  "id": "bedroom-1-title",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Bedroom 1"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "bedroom-1-bed",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "1 queen bed"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ]
            },
            {
              "id": "bedroom-2",
              "group": true,
              "children": [
                {
                  "id": "bedroom-2-image",
                  "image": "bedroom-2",
                  "alt": "Bedroom 2"
                },
                {
                  "id": "bedroom-2-title",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Bedroom 2"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "bedroom-2-bed",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "1 queen bed"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ]
            }
          ]
        },
        {
          "id": "booking",
          "items": [
            {
              "id": "booking-card",
              "component": "Card",
              "props": {
                "variant": "booking"
              },
              "children": [
                {
                  "id": "price-original",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary"
                  },
                  "children": [
                    "$500"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "price-current",
                  "component": "Text",
                  "props": {
                    "variant": "title"
                  },
                  "children": [
                    "$440 night"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "rating-reviews",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "★ 4.99 · 337 reviews"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "checkin-label",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "CHECK-IN"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "checkin-value",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "2/6/2023"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "checkout-label",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "CHECKOUT"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "checkout-value",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "2/11/2023"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "guests-label",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "GUESTS"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "guests-value",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "1 guest"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "reserve-btn",
                  "component": "Button",
                  "props": {
                    "variant": "primary",
                    "size": "l"
                  },
                  "children": [
                    "Reserve"
                  ],
                  "bindings": {
                    "onClick": {
                      "name": "handleReserve",
                      "purpose": "Show demo confirmation message"
                    }
                  },
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "no-charge-note",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm",
                    "tone": "secondary"
                  },
                  "children": [
                    "You won't be charged yet"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "breakdown-nights",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "$500 x 5 nights        $2,500"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "breakdown-discount",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Long stay discount        -$300"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "breakdown-cleaning",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Cleaning fee        $200"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "breakdown-service",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Service fee        $0"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "breakdown-total",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Total before taxes        $2,400"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "report-btn",
                  "component": "Button",
                  "props": {
                    "variant": "tertiary",
                    "size": "s"
                  },
                  "children": [
                    "리스팅 신고하기"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "inspiration-title",
          "items": [
            {
              "id": "ld-inspiration-title-text",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "Inspiration for future getaways"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "inspiration-tabs",
              "component": "Tabs",
              "props": {
                "items": [
                  {
                    "id": "popular",
                    "label": "Popular",
                    "content": null
                  },
                  {
                    "id": "arts-culture",
                    "label": "Arts & culture",
                    "content": null
                  },
                  {
                    "id": "beach",
                    "label": "Beach",
                    "content": null
                  },
                  {
                    "id": "mountains",
                    "label": "Mountains",
                    "content": null
                  },
                  {
                    "id": "outdoors",
                    "label": "Outdoors",
                    "content": null
                  },
                  {
                    "id": "things-to-do",
                    "label": "Things to do",
                    "content": null
                  },
                  {
                    "id": "travel-tips",
                    "label": "Travel tips & inspiration",
                    "content": null
                  },
                  {
                    "id": "airbnb-friendly",
                    "label": "Airbnb-friendly apartments",
                    "content": null
                  }
                ],
                "defaultTab": "popular"
              },
              "bindings": {
                "onTabChange": {
                  "name": "handleInspirationTabChange",
                  "purpose": "Select inspiration tab; nothing else changes"
                }
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "inspiration-cards",
          "items": [
            {
              "id": "dest-washington",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-washington-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Washington"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-washington-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Apartment rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-west-palm",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-west-palm-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "West Palm Beach"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-west-palm-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Cottage rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-savannah",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-savannah-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Savannah"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-savannah-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Villa rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-manhattan",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-manhattan-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Manhattan"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-manhattan-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Vacation rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-kansas",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-kansas-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Kansas City"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-kansas-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Apartment rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-destin",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-destin-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Destin"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-destin-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "House rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-amsterdam",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-amsterdam-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Amsterdam"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-amsterdam-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Apartment rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-st-pete",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-st-pete-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "St. Petersburg"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-st-pete-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Cottage rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-vegas",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-vegas-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Las Vegas"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-vegas-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "House rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-cartagena",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-cartagena-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Cartagena"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-cartagena-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Villa rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-milan",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-milan-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Milan"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-milan-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Condo rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-pocono",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-pocono-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Pocono Mountains"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-pocono-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Monthly Rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-sacramento",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-sacramento-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Sacramento"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-sacramento-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Apartment rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-jersey",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-jersey-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Jersey City"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-jersey-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "House rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-broken-bow",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-broken-bow-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Broken Bow"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-broken-bow-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "Cottage rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-osaka",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-osaka-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Osaka"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-osaka-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "House rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "dest-sarasota",
              "component": "Card",
              "props": {
                "variant": "default",
                "favorite": false
              },
              "children": [
                {
                  "id": "dest-sarasota-city",
                  "component": "Text",
                  "props": {
                    "variant": "body"
                  },
                  "children": [
                    "Sarasota"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dest-sarasota-type",
                  "component": "Text",
                  "props": {
                    "variant": "body-sm"
                  },
                  "children": [
                    "House rentals"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "inspiration-action",
          "items": [
            {
              "id": "ld-show-more-btn",
              "component": "Button",
              "props": {
                "variant": "tertiary",
                "size": "s"
              },
              "children": [
                "Show more"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "footer",
          "items": [
            {
              "id": "footer-support-title",
              "component": "Text",
              "props": {
                "variant": "body"
              },
              "children": [
                "Support"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-1",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Help Center"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-2",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Get help with a safety issue"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-3",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "AirCover"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-4",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Travel insurance"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-5",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Anti-discrimination"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-6",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Disability support"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-7",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Cancellation options"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-8",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Report neighborhood concern"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-title",
              "component": "Text",
              "props": {
                "variant": "body"
              },
              "children": [
                "Hosting"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-1",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Airbnb your home"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-2",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Airbnb your hotel"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-3",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Airbnb your experience"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-4",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Airbnb your service"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-5",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "AirCover for Hosts"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-6",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Earnings Protection"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-7",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Hosting resources"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-8",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Community Center"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-9",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Hosting responsibly"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-10",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Airbnb-friendly apartments"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-11",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Join a free hosting class"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-12",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Find a co-host"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-13",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Refer a host"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-title",
              "component": "Text",
              "props": {
                "variant": "body"
              },
              "children": [
                "Airbnb"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-1",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "2026 Summer Release"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-2",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Newsroom"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-3",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Careers"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-4",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Investors"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-5",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Gift cards"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-6",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "Airbnb.org emergency stays"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-bottom",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "© 2026 Airbnb, Inc. · Privacy · Terms · Your Privacy Choices"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-locale",
              "component": "Text",
              "props": {
                "variant": "body-sm"
              },
              "children": [
                "English (US)  ₩ KRW"
              ],
              "states": [
                "default"
              ]
            }
          ]
        }
      ],
      "layout": {
        "root": {
          "margin-inline": "auto",
          "overflow": "hidden",
          "display": "grid",
          "grid-template-columns": "1.6fr 1fr",
          "gap": "calc(var(--spacing) * 6)",
          "max-width": "90%",
          "padding-inline": "calc(var(--spacing) * 4)"
        },
        "header": {
          "grid-column": "1 / 3"
        },
        "title-actions": {
          "grid-column": "1 / 3",
          "display": "flex",
          "align-items": "center",
          "justify-content": "space-between",
          "padding-block": "calc(var(--spacing) * 4)"
        },
        "gallery": {
          "grid-column": "1 / 3",
          "display": "grid",
          "grid-template-columns": "2fr 1fr 1fr",
          "grid-template-rows": "1fr 1fr",
          "gap": "calc(var(--spacing) * 2)",
          "padding-block": "calc(var(--spacing) * 4)",
          "max-width": "calc(var(--spacing) * 320)",
          "margin-inline": "auto"
        },
        "listing-info": {
          "grid-column": "1",
          "display": "flex",
          "flex-direction": "column",
          "gap": "calc(var(--spacing) * 4)"
        },
        "bedrooms-title": {
          "grid-column": "1",
          "display": "flex",
          "flex-direction": "column",
          "padding-block": "calc(var(--spacing) * 6)"
        },
        "bedrooms": {
          "grid-column": "1",
          "display": "grid",
          "grid-template-columns": "repeat(2, 1fr)",
          "gap": "calc(var(--spacing) * 2)",
          "padding-block": "calc(var(--spacing) * 6)"
        },
        "booking": {
          "grid-column": "2",
          "grid-row": "4 / 7",
          "position": "sticky",
          "top": "calc(var(--spacing) * 2)",
          "align-self": "start",
          "width": "calc(var(--spacing) * 88)"
        },
        "inspiration-title": {
          "grid-column": "1 / 3",
          "display": "flex",
          "flex-direction": "column",
          "gap": "calc(var(--spacing) * 4)",
          "padding-block": "calc(var(--spacing) * 8)"
        },
        "inspiration-cards": {
          "grid-column": "1 / 3",
          "display": "grid",
          "grid-template-columns": "repeat(6, 1fr)",
          "gap": "calc(var(--spacing) * 4)"
        },
        "inspiration-action": {
          "grid-column": "1 / 3",
          "display": "flex",
          "justify-content": "center",
          "padding-block": "calc(var(--spacing) * 8)"
        },
        "footer": {
          "grid-column": "1 / 3",
          "display": "grid",
          "grid-template-columns": "repeat(3, 1fr)",
          "gap": "calc(var(--spacing) * 8)",
          "padding-block": "calc(var(--spacing) * 8)",
          "margin-block": "calc(var(--spacing) * 8) 0"
        },
        "gallery-main": {
          "grid-column": "1",
          "grid-row": "1 / 3",
          "width": "100%",
          "height": "100%",
          "object-fit": "cover"
        },
        "gallery-top-left": {
          "grid-column": "2",
          "grid-row": "1",
          "width": "100%",
          "height": "100%",
          "object-fit": "cover"
        },
        "gallery-top-right": {
          "grid-column": "3",
          "grid-row": "1",
          "width": "100%",
          "height": "100%",
          "object-fit": "cover"
        },
        "gallery-bottom-left": {
          "grid-column": "2",
          "grid-row": "2",
          "width": "100%",
          "height": "100%",
          "object-fit": "cover"
        },
        "gallery-img-5": {
          "grid-column": "3",
          "grid-row": "2",
          "width": "100%",
          "height": "100%",
          "object-fit": "cover"
        },
        "gallery-bottom-right": {
          "position": "relative"
        }
      },
      "media": []
    }
  ]
}
```

| Topic | Sourced facts and evidence | AI interpretation | Student decision/correction |
|---|---|---|---|
| Complete screens, sections, copy, data and optional matching images | my-docs/specs/plan.md; my-website/figma/Home.png; my-website/figma/ListingDetail.png | All sections and copy from plan.md | |
| Parts, public props, eligible scope and versions | pnpm ds:catalog output | Navigation/Button/Card reviewed scope; others starter | |
| Routes, events, and real/demo outcomes | my-docs/specs/plan.md Data and actions | Tab/chip selection, heart toggle, search filter, reserve demo | |
| Layout tokens, viewports and responsive behavior | my-docs/inbox/page-1-home.md | 4 cards in one row on desktop | |

| Question ID | Decision needed, choices and impact | Student answer | Status |
|---|---|---|---|
| (none) | | | resolved |
