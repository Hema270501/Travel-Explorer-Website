// API Keys (In a real application, these would be stored securely)
const UNSPLASH_ACCESS_KEY = 'YOUR_UNSPLASH_ACCESS_KEY';
const OPENWEATHER_API_KEY = 'YOUR_OPENWEATHER_API_KEY';

// Sample destination data
const destinations = [
    {
        id: 1,
        name: "Santorini, Greece",
        description: "A stunning Greek island known for its white-washed buildings and beautiful sunsets.",
        category: "beach",
        imageUrl: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    {
        id: 2,
        name: "Swiss Alps",
        description: "Breathtaking mountain range perfect for hiking and skiing adventures.",
        category: "mountain",
        imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    {
        id: 3,
        name: "Paris, France",
        description: "The city of love, famous for its art, culture, and iconic landmarks.",
        category: "city",
        imageUrl: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    {
        id: 4,
        name: "Rome, Italy",
        description: "Eternal city with ancient ruins, magnificent art, and delicious cuisine.",
        category: "historical",
        imageUrl: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    {
        id: 5,
        name: "Bali, Indonesia",
        description: "Tropical paradise with lush landscapes, temples, and beautiful beaches.",
        category: "beach",
        imageUrl: "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    },
    {
        id: 6,
        name: "Kyoto, Japan",
        description: "Traditional Japanese city with temples, gardens, and geisha culture.",
        category: "historical",
        imageUrl: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    }
];

// Famous places data for each city
const famousPlaces = {
    paris: [
        {
            name: "Eiffel Tower",
            type: "Landmark",
            description: "Iconic iron tower on the Champ de Mars in Paris, France. Named after engineer Gustave Eiffel, it was built as the centerpiece of the 1889 World's Fair.",
            images: [
                "https://images.unsplash.com/photo-1543349689-9a4d426bee8e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            ],
            bestTime: "Spring and Fall",
            entryFee: "€16-26",
            hours: "9:30 AM - 10:45 PM"
        },
        {
            name: "Louvre Museum",
            type: "Museum",
            description: "The world's largest art museum and a historic monument in Paris, France. Home to the Mona Lisa and Venus de Milo.",
            images: [
                "https://images.unsplash.com/photo-1590042853929-3e393b61b8e6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                "https://images.unsplash.com/photo-1623341215091-8dc0c9b70310?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            ],
            bestTime: "Weekday mornings",
            entryFee: "€17",
            hours: "9:00 AM - 6:00 PM"
        }
    ],
    rome: [
        {
            name: "Colosseum",
            type: "Historical Site",
            description: "An oval amphitheatre in the centre of Rome, Italy. Built of travertine limestone, tuff, and brick-faced concrete, it was the largest amphitheatre ever built at the time.",
            images: [
                "https://images.unsplash.com/photo-1552832230-c0197dd311b5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            ],
            bestTime: "Early morning",
            entryFee: "€16",
            hours: "8:30 AM - 7:00 PM"
        },
        {
            name: "Vatican City",
            type: "Religious Site",
            description: "The headquarters of the Roman Catholic Church and the smallest independent state in the world. Home to St. Peter's Basilica and the Sistine Chapel.",
            images: [
                "https://images.unsplash.com/photo-1591138289574-6a2986b1d7e7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                "https://images.unsplash.com/photo-1573545756749-21d1dd16b7a5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            ],
            bestTime: "Weekdays",
            entryFee: "€17-27",
            hours: "Varies by attraction"
        }
    ],
    london: [
        {
            name: "Big Ben & Houses of Parliament",
            type: "Landmark",
            description: "Iconic clock tower and the meeting place of the House of Commons and House of Lords. One of London's most recognizable landmarks.",
            images: [
                "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            ],
            bestTime: "All year",
            entryFee: "Free (exterior)",
            hours: "24/7 (exterior)"
        },
        {
            name: "Buckingham Palace",
            type: "Royal Palace",
            description: "The London residence and administrative headquarters of the monarch of the United Kingdom. Famous for the Changing of the Guard ceremony.",
            images: [
                "https://images.unsplash.com/photo-1592394675778-4239b838fb2c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                "https://images.unsplash.com/photo-1570512392373-9ad58e2c5ade?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            ],
            bestTime: "Summer months",
            entryFee: "£30",
            hours: "9:30 AM - 7:30 PM (Summer)"
        },
        {
            name: "Tower Bridge",
            type: "Bridge",
            description: "Combined bascule and suspension bridge in London built between 1886 and 1894. Offers spectacular views of the Thames.",
            images: [
                "https://images.unsplash.com/photo-1587332278434-702bb5e5d0c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                "https://images.unsplash.com/photo-1529655683826-aba9b3e77383?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            ],
            bestTime: "Evening for lights",
            entryFee: "£12",
            hours: "9:30 AM - 6:00 PM"
        }
    ],
    newyork: [
        {
            name: "Statue of Liberty",
            type: "Monument",
            description: "A colossal neoclassical sculpture on Liberty Island in New York Harbor. A gift from France representing freedom and democracy.",
            images: [
                "https://images.unsplash.com/photo-1548013146-72479768bada?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                "https://images.unsplash.com/photo-1506973035871-0e6e7f69978e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            ],
            bestTime: "Spring and Fall",
            entryFee: "$24.50",
            hours: "8:30 AM - 4:00 PM"
        },
        {
            name: "Times Square",
            type: "Entertainment District",
            description: "Major commercial intersection, tourist destination, and entertainment center in Midtown Manhattan. Known for its bright billboards.",
            images: [
                "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                "https://images.unsplash.com/photo-1506974925886-13ebab5c0c63?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            ],
            bestTime: "Evening",
            entryFee: "Free",
            hours: "24/7"
        },
        {
            name: "Central Park",
            type: "Urban Park",
            description: "An urban park between the Upper West and Upper East Sides of Manhattan. The most visited urban park in the United States.",
            images: [
                "https://images.unsplash.com/photo-1568515387631-8b650bbcdb90?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                "https://images.unsplash.com/photo-1578004539652-bbac21d0e61d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            ],
            bestTime: "Spring and Fall",
            entryFee: "Free",
            hours: "6:00 AM - 1:00 AM"
        }
    ],
    tokyo: [
        {
            name: "Tokyo Skytree",
            type: "Observation Tower",
            description: "Broadcasting and observation tower in Sumida, Tokyo. It became the tallest structure in Japan in 2010 and is the tallest tower in the world.",
            images: [
                "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                "https://images.unsplash.com/photo-1576671081837-490c6ec5c7b3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            ],
            bestTime: "Clear days",
            entryFee: "¥2,100-3,100",
            hours: "10:00 AM - 9:00 PM"
        },
        {
            name: "Senso-ji Temple",
            type: "Buddhist Temple",
            description: "Ancient Buddhist temple located in Asakusa, Tokyo. It is Tokyo's oldest temple, and one of its most significant.",
            images: [
                "https://images.unsplash.com/photo-1545560622-ca76d1c86675?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                "https://images.unsplash.com/photo-1551641501-9c8d0a4aa0f5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            ],
            bestTime: "Early morning",
            entryFee: "Free",
            hours: "6:00 AM - 5:00 PM"
        },
        {
            name: "Shibuya Crossing",
            type: "Landmark",
            description: "Famous scramble crossing in Shibuya, Tokyo. Known as the busiest pedestrian crossing in the world.",
            images: [
                "https://images.unsplash.com/photo-1542051841857-5f90071e7989?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                "https://images.unsplash.com/photo-1588773846620-1ae0a9153e6f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            ],
            bestTime: "Evening",
            entryFee: "Free",
            hours: "24/7"
        }
    ],
    india: [
        {
            name: "Taj Mahal",
            type: "Mausoleum",
            description: "An ivory-white marble mausoleum on the right bank of the river Yamuna in Agra. Built by Mughal emperor Shah Jahan in memory of his wife Mumtaz Mahal.",
            images: [
                "https://images.unsplash.com/photo-1564507592333-c60657eea523?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            ],
            bestTime: "October to March",
            entryFee: "₹1,100 (foreigners)",
            hours: "Sunrise to Sunset"
        },
        {
            name: "Red Fort",
            type: "Historical Fort",
            description: "A historic fort in Delhi that served as the main residence of the Mughal Emperors. Every year on Independence Day, the Prime Minister hoists the flag here.",
            images: [
                "https://images.unsplash.com/photo-1596383522853-1d86d76ccbf5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                "https://images.unsplash.com/photo-1587478223703-93848b11488e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            ],
            bestTime: "October to March",
            entryFee: "₹500 (foreigners)",
            hours: "9:30 AM - 4:30 PM"
        },
        {
            name: "India Gate",
            type: "War Memorial",
            description: "A war memorial located astride the Rajpath, on the eastern edge of the ceremonial axis of New Delhi, formerly called Kingsway.",
            images: [
                "https://images.unsplash.com/photo-1587478223703-93848b11488e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                "https://images.unsplash.com/photo-1592210459235-16d8d7af1fec?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            ],
            bestTime: "Evening",
            entryFee: "Free",
            hours: "24/7"
        }
    ],
    dubai: [
        {
            name: "Burj Khalifa",
            type: "Skyscraper",
            description: "The tallest structure and building in the world, standing at 828 meters. Features observation decks on the 124th, 125th, and 148th floors.",
            images: [
                "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                "https://images.unsplash.com/photo-1518684079-3c830dcef090?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            ],
            bestTime: "Evening for fountain show",
            entryFee: "AED 149-399",
            hours: "8:30 AM - 11:00 PM"
        },
        {
            name: "The Dubai Mall",
            type: "Shopping Mall",
            description: "The world's largest shopping mall by total area. Features over 1,200 shops, an aquarium, ice rink, and cinema complex.",
            images: [
                "https://images.unsplash.com/photo-1581338834647-b0fb40704e21?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                "https://images.unsplash.com/photo-1577083552431-6e5fd01988a3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            ],
            bestTime: "Weekdays",
            entryFee: "Free",
            hours: "10:00 AM - 12:00 AM"
        },
        {
            name: "Palm Jumeirah",
            type: "Artificial Islands",
            description: "An archipelago of artificial islands, which together resemble a palm tree. Home to luxury hotels, residential apartments, and beaches.",
            images: [
                "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                "https://images.unsplash.com/photo-1577083552431-6e5fd01988a3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            ],
            bestTime: "Winter months",
            entryFee: "Free (public areas)",
            hours: "24/7"
        }
    ],
    sydney: [
        {
            name: "Sydney Opera House",
            type: "Performing Arts Center",
            description: "Multi-venue performing arts centre at Sydney Harbour. One of the 20th century's most famous and distinctive buildings.",
            images: [
                "https://images.unsplash.com/photo-1528077309868-4b8f1834d1c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            ],
            bestTime: "All year",
            entryFee: "Tours from $42 AUD",
            hours: "9:00 AM - 5:00 PM"
        },
        {
            name: "Sydney Harbour Bridge",
            type: "Bridge",
            description: "Steel through arch bridge across Sydney Harbour. The bridge is nicknamed 'The Coathanger' because of its arch-based design.",
            images: [
                "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                "https://images.unsplash.com/photo-1598940603846-a1edd0ef5274?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            ],
            bestTime: "Sunrise or sunset",
            entryFee: "Free (walking)",
            hours: "24/7"
        },
        {
            name: "Bondi Beach",
            type: "Beach",
            description: "Popular beach and the name of the surrounding suburb in Sydney. Known for its golden sands and excellent surfing conditions.",
            images: [
                "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            ],
            bestTime: "Summer",
            entryFee: "Free",
            hours: "24/7"
        }
    ],
    barcelona: [
        {
            name: "Sagrada Familia",
            type: "Basilica",
            description: "Large unfinished Roman Catholic minor basilica designed by Catalan architect Antoni Gaudí. Construction began in 1882.",
            images: [
                "https://images.unsplash.com/photo-1583422409516-2895a77efded?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                "https://images.unsplash.com/photo-1598940603846-a1edd0ef5274?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            ],
            bestTime: "Morning light",
            entryFee: "€26-34",
            hours: "9:00 AM - 8:00 PM"
        },
        {
            name: "Park Güell",
            type: "Public Park",
            description: "Public park system composed of gardens and architectural elements located on Carmel Hill, in Barcelona. Designed by Antoni Gaudí.",
            images: [
                "https://images.unsplash.com/photo-1587332278434-702bb5e5d0c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                "https://images.unsplash.com/photo-1598940603846-a1edd0ef5274?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            ],
            bestTime: "Early morning",
            entryFee: "€10",
            hours: "9:30 AM - 7:30 PM"
        },
        {
            name: "La Rambla",
            type: "Street",
            description: "Street in central Barcelona, popular with tourists and locals alike. A tree-lined pedestrian mall between Plaça de Catalunya and the Christopher Columbus Monument.",
            images: [
                "https://images.unsplash.com/photo-1591138289574-6a2986b1d7e7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                "https://images.unsplash.com/photo-1598940603846-a1edd0ef5274?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
            ],
            bestTime: "Evening",
            entryFee: "Free",
            hours: "24/7"
        }
    ]
};

// DOM Elements
const destinationsContainer = document.getElementById('destinations-container');
const filterButtons = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const weatherInput = document.getElementById('weather-input');
const weatherBtn = document.getElementById('weather-btn');
const currentLocationBtn = document.getElementById('current-location-btn');
const weatherDisplay = document.getElementById('weather-display');
const weatherForecast = document.getElementById('weather-forecast');
const exploreBtn = document.getElementById('explore-btn');
const citySelect = document.getElementById('city-select');
const exploreCityBtn = document.getElementById('explore-city-btn');
const famousPlacesContainer = document.getElementById('famous-places-container');

// Initialize the application
document.addEventListener('DOMContentLoaded', function () {
    loadDestinations();
    setupEventListeners();
});

// Load destinations into the grid
function loadDestinations(filter = 'all', searchTerm = '') {
    destinationsContainer.innerHTML = '';

    let filteredDestinations = destinations;

    if (filter !== 'all') {
        filteredDestinations = destinations.filter(dest => dest.category === filter);
    }

    if (searchTerm) {
        const term = searchTerm.toLowerCase();
        filteredDestinations = filteredDestinations.filter(dest =>
            dest.name.toLowerCase().includes(term) ||
            dest.description.toLowerCase().includes(term)
        );
    }

    if (filteredDestinations.length === 0) {
        destinationsContainer.innerHTML = '<div class="loading">No destinations found matching your criteria.</div>';
        return;
    }

    filteredDestinations.forEach(destination => {
        const destinationCard = createDestinationCard(destination);
        destinationsContainer.appendChild(destinationCard);
    });
}

// Create a destination card element
function createDestinationCard(destination) {
    const card = document.createElement('div');
    card.className = 'destination-card';
    card.setAttribute('data-category', destination.category);

    card.innerHTML = `
        <div class="destination-image">
            <img src="${destination.imageUrl}" alt="${destination.name}" onerror="this.src='https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80'">
        </div>
        <div class="destination-info">
            <h3>${destination.name}</h3>
            <p>${destination.description}</p>
            <div class="destination-meta">
                <span><i class="fas fa-map-marker-alt"></i> ${destination.category.charAt(0).toUpperCase() + destination.category.slice(1)}</span>
                <button class="btn btn-secondary check-weather" data-location="${destination.name.split(',')[0]}">Check Weather</button>
            </div>
        </div>
    `;

    const weatherBtn = card.querySelector('.check-weather');
    weatherBtn.addEventListener('click', function () {
        const location = this.getAttribute('data-location');
        weatherInput.value = location;
        getWeatherData(location);
        document.getElementById('weather').scrollIntoView({ behavior: 'smooth' });
    });

    return card;
}

// Load famous places for selected city
function loadFamousPlaces(city) {
    famousPlacesContainer.innerHTML = '<div class="loading">Loading famous places...</div>';

    setTimeout(() => {
        if (famousPlaces[city]) {
            displayFamousPlaces(famousPlaces[city]);
        } else {
            famousPlacesContainer.innerHTML = `
                <div class="placeholder">
                    <i class="fas fa-landmark"></i>
                    <p>Famous places data not available for this city yet.</p>
                </div>
            `;
        }
    }, 1000);
}

// Display famous places
function displayFamousPlaces(places) {
    famousPlacesContainer.innerHTML = `
        <div class="places-grid">
            ${places.map(place => `
                <div class="place-card">
                    <div class="place-images">
                        <img src="${place.images[0]}" alt="${place.name}" class="place-main-image">
                        <div class="place-thumbnails">
                            ${place.images.slice(1).map(img => `
                                <img src="${img}" alt="${place.name}" class="place-thumbnail">
                            `).join('')}
                        </div>
                    </div>
                    <div class="place-info">
                        <h3>${place.name}</h3>
                        <span class="place-type">${place.type}</span>
                        <p class="place-description">${place.description}</p>
                        <div class="place-features">
                            <div class="place-feature">
                                <i class="fas fa-clock"></i>
                                <span>Best Time: ${place.bestTime}</span>
                            </div>
                            <div class="place-feature">
                                <i class="fas fa-ticket"></i>
                                <span>Entry: ${place.entryFee}</span>
                            </div>
                            <div class="place-feature">
                                <i class="fas fa-door-open"></i>
                                <span>Hours: ${place.hours}</span>
                            </div>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;

    document.querySelectorAll('.place-thumbnail').forEach(thumb => {
        thumb.addEventListener('click', function () {
            const mainImage = this.closest('.place-images').querySelector('.place-main-image');
            const tempSrc = mainImage.src;
            mainImage.src = this.src;
            this.src = tempSrc;
        });
    });
}

// Setup event listeners
function setupEventListeners() {
    // Filter buttons
    filterButtons.forEach(button => {
        button.addEventListener('click', function () {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            const filter = this.getAttribute('data-filter');
            loadDestinations(filter, searchInput.value);
        });
    });

    // Search functionality
    searchBtn.addEventListener('click', function () {
        const searchTerm = searchInput.value.trim();
        const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
        loadDestinations(activeFilter, searchTerm);
    });

    searchInput.addEventListener('keyup', function (event) {
        if (event.key === 'Enter') searchBtn.click();
    });

    // Weather functionality
    weatherBtn.addEventListener('click', function () {
        const location = weatherInput.value.trim();
        if (location) getWeatherData(location);
    });

    weatherInput.addEventListener('keyup', function (event) {
        if (event.key === 'Enter') weatherBtn.click();
    });

    // Current location weather
    currentLocationBtn.addEventListener('click', function () {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                position => {
                    const lat = position.coords.latitude;
                    const lon = position.coords.longitude;
                    getWeatherByCoords(lat, lon);
                },
                error => {
                    alert('Unable to retrieve your location. Please enter a city name manually.');
                }
            );
        } else {
            alert('Geolocation is not supported by this browser.');
        }
    });

    // Famous places functionality
    exploreCityBtn.addEventListener('click', function () {
        const selectedCity = citySelect.value;
        if (selectedCity) {
            loadFamousPlaces(selectedCity);
        } else {
            alert('Please select a city first.');
        }
    });

    // Explore button
    exploreBtn.addEventListener('click', function () {
        document.getElementById('destinations').scrollIntoView({ behavior: 'smooth' });
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// WEATHER FUNCTIONS (Your improved weather code)
function generateRealisticWeatherData(location) {
    const now = new Date();
    const month = now.getMonth();
    const hour = now.getHours();
    const isDaytime = hour >= 6 && hour <= 18;

    const baseTemp = getSeasonalTemperature(month, location);
    const tempVariation = getTimeOfDayVariation(hour);
    const currentTemp = Math.round(baseTemp + tempVariation);
    const weatherCondition = generateWeatherCondition(month, location);
    const feelsLike = calculateFeelsLikeTemperature(currentTemp, weatherCondition);
    const humidity = generateHumidity(weatherCondition, month);
    const windSpeed = generateWindSpeed(weatherCondition);

    return {
        name: location,
        main: {
            temp: currentTemp,
            feels_like: feelsLike,
            humidity: humidity,
            pressure: Math.round(1013 + (Math.random() * 30 - 15)),
            temp_min: Math.round(currentTemp - (3 + Math.random() * 5)),
            temp_max: Math.round(currentTemp + (3 + Math.random() * 5))
        },
        weather: [{
            main: weatherCondition.type,
            description: weatherCondition.description,
            icon: getWeatherIconCode(weatherCondition.type, isDaytime)
        }],
        wind: { speed: windSpeed, deg: Math.round(Math.random() * 360) },
        visibility: generateVisibility(weatherCondition),
        dt: Math.floor(now.getTime() / 1000),
        sys: { sunrise: 6, sunset: 18 } // Simplified times
    };
}

function getSeasonalTemperature(month, location) {
    const seasonalTemps = {
        11: { northern: 2, southern: 25, equatorial: 28 }, 0: { northern: 1, southern: 26, equatorial: 28 },
        1: { northern: 3, southern: 25, equatorial: 28 }, 2: { northern: 10, southern: 20, equatorial: 28 },
        3: { northern: 15, southern: 15, equatorial: 28 }, 4: { northern: 18, southern: 12, equatorial: 28 },
        5: { northern: 22, southern: 8, equatorial: 28 }, 6: { northern: 25, southern: 7, equatorial: 28 },
        7: { northern: 24, southern: 8, equatorial: 28 }, 8: { northern: 19, southern: 12, equatorial: 28 },
        9: { northern: 14, southern: 16, equatorial: 28 }, 10: { northern: 8, southern: 20, equatorial: 28 }
    };

    let hemisphere = 'northern';
    const southernLocations = ['sydney', 'melbourne', 'auckland', 'capetown', 'buenosaires', 'rio'];
    const equatorialLocations = ['singapore', 'bangkok', 'jakarta', 'kualalumpur', 'quito', 'nairobi'];
    const locationLower = location.toLowerCase();

    if (southernLocations.some(s => locationLower.includes(s))) hemisphere = 'southern';
    else if (equatorialLocations.some(e => locationLower.includes(e))) hemisphere = 'equatorial';

    const baseTemp = seasonalTemps[month][hemisphere];
    return baseTemp + (Math.random() * 10 - 5);
}

function getTimeOfDayVariation(hour) {
    const radians = (hour - 4) * (Math.PI / 12);
    return Math.sin(radians) * 8;
}

function generateWeatherCondition(month, location) {
    const conditions = {
        0: { clear: 0.3, clouds: 0.4, rain: 0.2, snow: 0.1 }, 1: { clear: 0.4, clouds: 0.4, rain: 0.15, snow: 0.05 },
        11: { clear: 0.3, clouds: 0.4, rain: 0.2, snow: 0.1 }, 2: { clear: 0.5, clouds: 0.3, rain: 0.2, snow: 0.0 },
        3: { clear: 0.6, clouds: 0.25, rain: 0.15, snow: 0.0 }, 4: { clear: 0.7, clouds: 0.2, rain: 0.1, snow: 0.0 },
        5: { clear: 0.8, clouds: 0.15, rain: 0.05, snow: 0.0 }, 6: { clear: 0.8, clouds: 0.15, rain: 0.05, snow: 0.0 },
        7: { clear: 0.7, clouds: 0.2, rain: 0.1, snow: 0.0 }, 8: { clear: 0.6, clouds: 0.25, rain: 0.15, snow: 0.0 },
        9: { clear: 0.5, clouds: 0.3, rain: 0.2, snow: 0.0 }, 10: { clear: 0.4, clouds: 0.35, rain: 0.2, snow: 0.05 }
    };

    const locationLower = location.toLowerCase();
    const isEquatorial = ['singapore', 'bangkok', 'jakarta', 'kualalumpur'].some(l => locationLower.includes(l));

    if (isEquatorial) {
        const equatorialConditions = { clear: 0.3, clouds: 0.3, rain: 0.4, snow: 0.0 };
        return getRandomCondition(equatorialConditions);
    }

    return getRandomCondition(conditions[month]);
}

function getRandomCondition(probabilities) {
    const rand = Math.random();
    let cumulative = 0;
    for (const [condition, prob] of Object.entries(probabilities)) {
        cumulative += prob;
        if (rand <= cumulative) {
            return {
                type: condition === 'clouds' ? 'Clouds' : condition === 'rain' ? 'Rain' : condition === 'snow' ? 'Snow' : 'Clear',
                description: getWeatherDescription(condition)
            };
        }
    }
    return { type: 'Clear', description: 'Clear sky' };
}

function getWeatherDescription(condition) {
    const descriptions = {
        clear: ['Clear sky', 'Sunny', 'Mostly clear'],
        clouds: ['Partly cloudy', 'Overcast', 'Mostly cloudy', 'Broken clouds'],
        rain: ['Light rain', 'Moderate rain', 'Heavy rain', 'Showers'],
        snow: ['Light snow', 'Snow', 'Heavy snow', 'Snow showers']
    };
    const options = descriptions[condition] || ['Clear sky'];
    return options[Math.floor(Math.random() * options.length)];
}

function calculateFeelsLikeTemperature(temp, weatherCondition) {
    let feelsLike = temp;
    if (temp < 10 && weatherCondition.type !== 'Clear') feelsLike = Math.round(temp - (Math.random() * 3));
    if (temp > 25 && weatherCondition.type === 'Clear') feelsLike = Math.round(temp + (Math.random() * 3));
    return feelsLike;
}

function generateHumidity(weatherCondition, month) {
    const baseHumidity = { clear: 50 + (Math.random() * 30), clouds: 65 + (Math.random() * 25), rain: 80 + (Math.random() * 15), snow: 75 + (Math.random() * 20) };
    const seasonalAdjustment = [5, 6, 7].includes(month) ? 10 : 0;
    return Math.round(baseHumidity[weatherCondition.type.toLowerCase()] + seasonalAdjustment);
}

function generateWindSpeed(weatherCondition) {
    const baseSpeeds = { clear: 2 + (Math.random() * 8), clouds: 5 + (Math.random() * 10), rain: 8 + (Math.random() * 12), snow: 3 + (Math.random() * 7) };
    return (baseSpeeds[weatherCondition.type.toLowerCase()] || 5).toFixed(1);
}

function generateVisibility(weatherCondition) {
    const visibilityRanges = { clear: { min: 15, max: 25 }, clouds: { min: 10, max: 20 }, rain: { min: 5, max: 15 }, snow: { min: 2, max: 8 } };
    const range = visibilityRanges[weatherCondition.type.toLowerCase()] || visibilityRanges.clear;
    return Math.round(range.min + (Math.random() * (range.max - range.min))) * 1000;
}

function generateRealisticForecastData(location) {
    const forecast = [];
    const baseDate = new Date();
    for (let i = 0; i < 5; i++) {
        const forecastDate = new Date(baseDate);
        forecastDate.setDate(baseDate.getDate() + i);
        const forecastMonth = forecastDate.getMonth();
        const baseTemp = getSeasonalTemperature(forecastMonth, location);
        const dailyTemp = baseTemp + (Math.random() * 6 - 3);
        const weatherCondition = generateWeatherCondition(forecastMonth, location);

        forecast.push({
            dt: Math.floor(forecastDate.getTime() / 1000),
            main: { temp: Math.round(dailyTemp), temp_max: Math.round(dailyTemp + (2 + Math.random() * 4)), temp_min: Math.round(dailyTemp - (2 + Math.random() * 4)), humidity: generateHumidity(weatherCondition, forecastMonth) },
            weather: [{ main: weatherCondition.type, description: weatherCondition.description, icon: getWeatherIconCode(weatherCondition.type, true) }],
            wind: { speed: generateWindSpeed(weatherCondition) }
        });
    }
    return { list: forecast };
}

function getWeatherIconCode(condition, isDaytime) {
    const icons = { 'Clear': isDaytime ? '01d' : '01n', 'Clouds': isDaytime ? '03d' : '03n', 'Rain': isDaytime ? '10d' : '10n', 'Snow': '13d', 'Thunderstorm': '11d' };
    return icons[condition] || '01d';
}

function displayWeatherData(data) {
    const date = new Date(data.dt * 1000);
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const formattedDate = date.toLocaleDateString('en-US', options);
    const isDaytime = data.dt > data.sys.sunrise && data.dt < data.sys.sunset;
    const dayNightText = isDaytime ? 'Daytime' : 'Nighttime';

    weatherDisplay.innerHTML = `
        <div class="weather-info">
            <div class="weather-header">
                <h3 class="weather-location">${data.name}</h3>
                <div class="weather-date">${formattedDate}</div>
            </div>
            <div class="weather-main">
                <div class="weather-icon">${getWeatherIcon(data.weather[0].main, isDaytime)}</div>
                <div class="weather-temps">
                    <div class="weather-temp">${Math.round(data.main.temp)}°C</div>
                    <div class="weather-feels-like">Feels like ${Math.round(data.main.feels_like)}°C</div>
                    <div class="weather-daynight">${dayNightText}</div>
                </div>
            </div>
            <p class="weather-desc">${data.weather[0].description}</p>
            <div class="weather-details">
                <div class="weather-detail">
                    <i class="fas fa-temperature-low"></i>
                    <span>Min/Max</span>
                    <span>${Math.round(data.main.temp_min)}°/${Math.round(data.main.temp_max)}°</span>
                </div>
                <div class="weather-detail">
                    <i class="fas fa-tint"></i>
                    <span>Humidity</span>
                    <span>${data.main.humidity}%</span>
                </div>
                <div class="weather-detail">
                    <i class="fas fa-wind"></i>
                    <span>Wind</span>
                    <span>${data.wind.speed} km/h</span>
                </div>
                <div class="weather-detail">
                    <i class="fas fa-compress-arrows-alt"></i>
                    <span>Pressure</span>
                    <span>${data.main.pressure} hPa</span>
                </div>
                <div class="weather-detail">
                    <i class="fas fa-eye"></i>
                    <span>Visibility</span>
                    <span>${(data.visibility / 1000).toFixed(1)} km</span>
                </div>
                <div class="weather-detail">
                    <i class="fas fa-sun"></i>
                    <span>Sunrise/Sunset</span>
                    <span>${data.sys.sunrise}:00/${data.sys.sunset}:00</span>
                </div>
            </div>
        </div>
    `;
}

function getWeatherIcon(condition, isDaytime) {
    const iconMap = {
        'Clear': isDaytime ? 'fas fa-sun' : 'fas fa-moon',
        'Clouds': isDaytime ? 'fas fa-cloud-sun' : 'fas fa-cloud-moon',
        'Rain': isDaytime ? 'fas fa-cloud-rain' : 'fas fa-cloud-moon-rain',
        'Snow': 'fas fa-snowflake', 'Thunderstorm': 'fas fa-bolt',
        'Drizzle': isDaytime ? 'fas fa-cloud-sun-rain' : 'fas fa-cloud-moon-rain',
        'Mist': 'fas fa-smog'
    };
    return `<i class="${iconMap[condition] || 'fas fa-cloud-sun'}"></i>`;
}

async function getWeatherData(location) {
    weatherDisplay.innerHTML = `<div class="loading"><i class="fas fa-spinner fa-spin"></i><p>Loading accurate weather data for ${location}...</p></div>`;
    weatherForecast.innerHTML = '';

    try {
        const mockWeatherData = generateRealisticWeatherData(location);
        const mockForecastData = generateRealisticForecastData(location);
        await new Promise(resolve => setTimeout(resolve, 800));
        displayWeatherData(mockWeatherData);
        displayWeatherForecast(mockForecastData);
    } catch (error) {
        console.error('Error fetching weather data:', error);
        weatherDisplay.innerHTML = `<div class="loading"><i class="fas fa-exclamation-triangle"></i><p>Failed to load weather data. Please try again.</p></div>`;
    }
}

async function getWeatherByCoords(lat, lon) {
    weatherDisplay.innerHTML = `<div class="loading"><i class="fas fa-spinner fa-spin"></i><p>Loading weather data for your location...</p></div>`;
    weatherForecast.innerHTML = '';

    try {
        const mockWeatherData = generateRealisticWeatherData('Your Location');
        const mockForecastData = generateRealisticForecastData('Your Location');
        await new Promise(resolve => setTimeout(resolve, 800));
        displayWeatherData(mockWeatherData);
        displayWeatherForecast(mockForecastData);
    } catch (error) {
        console.error('Error fetching weather data:', error);
        weatherDisplay.innerHTML = `<div class="loading"><i class="fas fa-exclamation-triangle"></i><p>Failed to load weather data. Please try again.</p></div>`;
    }
}

function displayWeatherForecast(forecastData) {
    weatherForecast.innerHTML = `
        <h3 style="text-align: center; margin-bottom: 20px; color: var(--dark-color);">5-Day Forecast</h3>
        <div class="weather-forecast-grid">
            ${forecastData.list.map(day => {
        const date = new Date(day.dt * 1000);
        const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
        const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        return `
                    <div class="forecast-day">
                        <div class="forecast-date">${dayName}<br>${dateStr}</div>
                        <div class="forecast-icon">${getWeatherIcon(day.weather[0].main, true)}</div>
                        <div class="forecast-temp">${Math.round(day.main.temp)}°C</div>
                        <div class="forecast-description">${day.weather[0].description}</div>
                        <div class="forecast-range">H: ${Math.round(day.main.temp_max)}°C L: ${Math.round(day.main.temp_min)}°C</div>
                    </div>
                `;
    }).join('')}
        </div>
    `;
}
function displayWeatherForecast(forecastData) {
    weatherForecast.innerHTML = `
        <h3 style="text-align: center; margin-bottom: 20px; color: var(--dark-color);">5-Day Forecast</h3>
        <div class="weather-forecast-container">
            <button class="scroll-btn scroll-btn-left hidden" id="scroll-left">
                <i class="fas fa-chevron-left"></i>
            </button>
            <div class="weather-forecast-grid" id="forecast-grid">
                ${forecastData.list.map((day, index) => {
        const date = new Date(day.dt * 1000);
        const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
        const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        return `
                        <div class="forecast-day" data-index="${index}">
                            <div class="forecast-date">${dayName}<br>${dateStr}</div>
                            <div class="forecast-icon">${getWeatherIcon(day.weather[0].main, true)}</div>
                            <div class="forecast-temp">${Math.round(day.main.temp)}°C</div>
                            <div class="forecast-description">${day.weather[0].description}</div>
                            <div class="forecast-range">H: ${Math.round(day.main.temp_max)}°C<br>L: ${Math.round(day.main.temp_min)}°C</div>
                        </div>
                    `;
    }).join('')}
            </div>
            <button class="scroll-btn scroll-btn-right" id="scroll-right">
                <i class="fas fa-chevron-right"></i>
            </button>
            <div class="forecast-nav" id="forecast-nav">
                ${forecastData.list.map((_, index) => `
                    <div class="nav-dot ${index === 0 ? 'active' : ''}" data-index="${index}"></div>
                `).join('')}
            </div>
        </div>
    `;

    // Initialize scroll functionality
    initializeForecastScroll();
}

function initializeForecastScroll() {
    const forecastGrid = document.getElementById('forecast-grid');
    const scrollLeftBtn = document.getElementById('scroll-left');
    const scrollRightBtn = document.getElementById('scroll-right');
    const navDots = document.querySelectorAll('.nav-dot');

    if (!forecastGrid) return;

    const scrollAmount = 160; // Adjust based on card width + gap
    let currentScroll = 0;
    let maxScroll = forecastGrid.scrollWidth - forecastGrid.clientWidth;

    // Update scroll buttons visibility
    function updateScrollButtons() {
        currentScroll = forecastGrid.scrollLeft;
        maxScroll = forecastGrid.scrollWidth - forecastGrid.clientWidth;

        if (currentScroll <= 0) {
            scrollLeftBtn.classList.add('hidden');
        } else {
            scrollLeftBtn.classList.remove('hidden');
        }

        if (currentScroll >= maxScroll - 10) { // 10px tolerance
            scrollRightBtn.classList.add('hidden');
        } else {
            scrollRightBtn.classList.remove('hidden');
        }

        // Update active nav dot
        const visibleIndex = Math.round(currentScroll / scrollAmount);
        navDots.forEach((dot, index) => {
            dot.classList.toggle('active', index === visibleIndex);
        });
    }

    // Scroll left function
    scrollLeftBtn.addEventListener('click', () => {
        forecastGrid.scrollBy({
            left: -scrollAmount,
            behavior: 'smooth'
        });
    });

    // Scroll right function
    scrollRightBtn.addEventListener('click', () => {
        forecastGrid.scrollBy({
            left: scrollAmount,
            behavior: 'smooth'
        });
    });

    // Nav dot click functionality
    navDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            forecastGrid.scrollTo({
                left: index * scrollAmount,
                behavior: 'smooth'
            });
        });
    });

    // Update on scroll
    forecastGrid.addEventListener('scroll', updateScrollButtons);

    // Update on resize
    window.addEventListener('resize', updateScrollButtons);

    // Initial update
    updateScrollButtons();

    // Add keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            scrollLeftBtn.click();
        } else if (e.key === 'ArrowRight') {
            scrollRightBtn.click();
        }
    });
}