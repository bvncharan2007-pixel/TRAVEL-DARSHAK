
const STORAGE_KEYS = {
    USERS: 'travel_darshak_users',
    GUIDES: 'travel_darshak_guides',
    PLACES: 'travel_darshak_places',
    BOOKINGS: 'travel_darshak_bookings',
    CURRENT_USER: 'travel_darshak_current_user',
    CART: 'travel_darshak_cart',
};

// Initial Mock Data
const INITIAL_USERS = [
    { id: '1', name: 'Admin User', email: 'admin@travel.com', password: 'password', role: 'admin' },
    {
        id: '2',
        name: 'John Doe',
        email: 'tourist@travel.com',
        password: 'password',
        role: 'tourist',
        phone: '+91 9876543210',
        language: 'English',
        bio: 'Loves historical places and food tours.',
        image: ''
    },
    { id: '3', name: 'Jane Guide', email: 'guide@travel.com', password: 'password', role: 'guide' },
    { id: '5', name: 'Rahul Sharma', email: 'rahul.guide@travel.com', password: 'password', role: 'guide' },
    { id: '6', name: 'Priya Patel', email: 'priya.guide@travel.com', password: 'password', role: 'guide' },
    { id: '7', name: 'Amit Kumar', email: 'amit.guide@travel.com', password: 'password', role: 'guide' },
    { id: '8', name: 'Sneha Reddy', email: 'sneha.guide@travel.com', password: 'password', role: 'guide' }
];

const INITIAL_GUIDES = [
    {
        id: '1',
        userId: '3',
        name: 'Jane Guide',
        languages: ['English', 'Spanish', 'French'],
        experience: '5 years',
        location: 'New York, USA',
        bio: 'Experienced local guide passionate about history and food.',
        isVerified: true,
        availableForHosting: true,
        rating: 4.8,
        reviews: 12,
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
    },
    {
        id: '2',
        userId: '5',
        name: 'Rahul Sharma',
        languages: ['English', 'Hindi'],
        experience: '7 years',
        location: 'Agra, India',
        bio: 'Expert in Mughal history and local street food. Certified by local tourism board.',
        isVerified: true,
        availableForHosting: false,
        rating: 4.9,
        reviews: 45,
        image: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=150'
    },
    {
        id: '3',
        userId: '6',
        name: 'Priya Patel',
        languages: ['English', 'Gujarati', 'Hindi'],
        experience: '3 years',
        location: 'Goa, India',
        bio: 'Adventure lover and beach enthusiast. Knows all the hidden gems of Goa.',
        isVerified: true,
        availableForHosting: true,
        rating: 4.7,
        reviews: 28,
        image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'
    },
    {
        id: '4',
        userId: '7',
        name: 'Amit Kumar',
        languages: ['English', 'Hindi', 'Punjabi'],
        experience: '10 years',
        location: 'Jaipur, India',
        bio: 'Historian and storyteller. Making the royal past of Rajasthan come alive.',
        isVerified: true,
        availableForHosting: true,
        rating: 5.0,
        reviews: 102,
        image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150'
    },
    {
        id: '5',
        userId: '8',
        name: 'Sneha Reddy',
        languages: ['English', 'Telugu', 'Hindi'],
        experience: '4 years',
        location: 'Hampi, India',
        bio: 'Architectural enthusiast sharing the ancient stories of Vijayanagara Empire.',
        isVerified: true,
        availableForHosting: false,
        rating: 4.6,
        reviews: 19,
        image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=150'
    }
];

const INITIAL_PLACES = [
    {
        id: '1',
        name: '🕌 Taj Mahal – Agra',
        location: 'Agra, Uttar Pradesh',
        description: 'One of the seven wonders of the world, a symbol of eternal love.',
        image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&q=80&w=1000',
        subPlaces: [
            { id: '101', name: 'Mehtab Bagh', description: 'Moonlight garden offering a stunning view of the Taj Mahal across the river.', estimatedTime: '1-2 hours', image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&q=80&w=1000' },
            { id: '102', name: 'Agra Fort', description: 'Historic fort that served as the main residence of the emperors of the Mughal Dynasty.', estimatedTime: '2-3 hours', image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&q=80&w=1000' },
            { id: '103', name: 'Itmad-ud-Daulah (Baby Taj)', description: 'Mughal mausoleum often described as a "jewel box", sometimes called the "Baby Taj".', estimatedTime: '1.5 hours', image: 'https://images.unsplash.com/photo-1590474254533-5a26f1cf3d4a?auto=format&fit=crop&q=80&w=1000' }
        ]
    },
    {
        id: '2',
        name: '🏖️ Goa Beaches',
        location: 'Goa',
        description: 'Sun, sand, and sea. Experience the vibrant nightlife and serene beaches.',
        image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&q=80&w=1000',
        subPlaces: [
            { id: '201', name: 'Calangute Beach', description: 'The "Queen of Beaches," famous for its water sports and vibrant shacks.', estimatedTime: '3-4 hours', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&q=80&w=1000' },
            { id: '202', name: 'Baga Beach', description: 'Known for its high-energy nightlife, beach parties, and delicious seafood.', estimatedTime: '2-3 hours', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1000' },
            { id: '203', name: 'Anjuna Beach', description: 'Famous for its bohemian vibes, trance parties, and the iconic flea market.', estimatedTime: '3 hours', image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&q=80&w=1000' },
            { id: '204', name: 'Fort Aguada', description: 'A well-preserved 17th-century Portuguese fort standing on Sinquerim Beach.', estimatedTime: '1.5 hours', image: 'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&q=80&w=1000' }
        ]
    },
    {
        id: '3',
        name: '🏰 Jaipur',
        location: 'Jaipur, Rajasthan',
        description: 'Explore the royal heritage and architecture of the Pink City.',
        image: 'https://images.unsplash.com/photo-1524230507669-5ff97982bb5e?auto=format&fit=crop&q=80&w=1000',
        subPlaces: [
            { id: '301', name: 'City Palace Jaipur', description: 'A breathtaking fusion of Mughal and Rajput architecture, featuring museums and royal residences.', estimatedTime: '2-3 hours', image: 'https://images.unsplash.com/photo-1477587458883-47145ed11c?auto=format&fit=crop&q=80&w=1000' },
            { id: '302', name: 'Hawa Mahal', description: 'The "Palace of Winds," an iconic five-story pink sandstone structure with 953 small windows.', estimatedTime: '1 hour', image: 'https://images.unsplash.com/photo-1524230507669-5ff97982bb5e?auto=format&fit=crop&q=80&w=1000' },
            { id: '303', name: 'Jantar Mantar', description: 'An astronomical observatory featuring the world\'s largest stone sundial.', estimatedTime: '1.5 hours', image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&q=80&w=1000' },
            { id: '304', name: 'Amber Fort', description: 'A majestic hilltop fort known for its artistic Hindu elements and elephant rides.', estimatedTime: '3-4 hours', image: 'https://images.unsplash.com/photo-1548013146-5c4b8b6c4c47?auto=format&fit=crop&q=80&w=1000' },
            { id: '305', name: 'Nahargarh Fort', description: 'Stands on the edge of the Aravalli Hills, providing spectacular panoramic views of Jaipur.', estimatedTime: '2 hours', image: 'https://images.unsplash.com/photo-1599661046289-481d9f8792a4?auto=format&fit=crop&q=80&w=1000' }
        ]
    },
    {
        id: '4',
        name: '🔱 Varanasi',
        location: 'Varanasi, Uttar Pradesh',
        description: 'The spiritual capital of India, famous for its Ganga Aarti.',
        image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&q=80&w=1000',
        subPlaces: [
            { id: '401', name: 'Dashashwamedh Ghat', description: 'The main ghat in Varanasi, famous for the daily evening Agni Pooja.', estimatedTime: '2 hours', image: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&q=80&w=1000' },
            { id: '402', name: 'Assi Ghat', description: 'The southernmost ghat, where pilgrims bathe before paying homage to Lord Shiva.', estimatedTime: '1.5 hours', image: 'https://images.unsplash.com/photo-1506461883276-594a12b11cf3?auto=format&fit=crop&q=80&w=1000' },
            { id: '403', name: 'Manikarnika Ghat', description: 'One of the oldest and most sacred ghats serving as the primary cremation ground.', estimatedTime: '1 hour', image: 'https://images.unsplash.com/photo-1545462770-c84e98f15a89?auto=format&fit=crop&q=80&w=1000' },
            { id: '404', name: 'Kashi Vishwanath Temple', description: 'One of the holiest Hindu temples dedicated to Lord Shiva.', estimatedTime: '2-3 hours', image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&q=80&w=1000' }
        ]
    },
    {
        id: '5',
        name: '🚣 Kerala Backwaters',
        location: 'Alleppey, Kerala',
        description: 'Cruise through the serene backwaters on a houseboat.',
        image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=80&w=1000',
        subPlaces: [
            { id: '501', name: 'Alleppey Houseboats', description: 'Experience the unique charm of staying on a traditional Kettuvallam while cruising through the backwaters.', estimatedTime: 'Full Day', image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&q=80&w=1000' },
            { id: '502', name: 'Kumarakom Bird Sanctuary', description: 'A paradise for bird watchers, situated on the banks of Vembanad Lake.', estimatedTime: '2-3 hours', image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1000' },
            { id: '503', name: 'Marari Beach', description: 'A quiet and peaceful beach, perfect for relaxation and enjoying the natural beauty of the coast.', estimatedTime: '3-4 hours', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1000' }
        ]
    },
    {
        id: '6',
        name: '🏔️ Ladakh',
        location: 'Leh, Ladakh',
        description: 'Breathtaking landscapes, monasteries, and adventure.',
        image: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&q=80&w=1000',
        subPlaces: [
            { id: '601', name: 'Pangong Lake', description: 'A high-altitude endorheic lake known for its crystal-clear water that changes color throughout the day.', estimatedTime: '4-5 hours', image: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&q=80&w=1000' },
            { id: '602', name: 'Nubra Valley', description: 'A stunning cold desert known for its white sand dunes and the unique double-humped Bactrian camels.', estimatedTime: 'Full Day', image: 'https://images.unsplash.com/photo-1519922639192-e73293ca430e?auto=format&fit=crop&q=80&w=1000' },
            { id: '603', name: 'Thiksey Monastery', description: 'A magnificent dodeca-storey monastery of the Gelugpa sect, resembling the Potala Palace in Lhasa.', estimatedTime: '1.5 hours', image: 'https://images.unsplash.com/photo-1571536802807-30451e3955d8?auto=format&fit=crop&q=80&w=1000' },
            { id: '604', name: 'Magnetic Hill', description: 'Experience the gravity-defying phenomenon where vehicles appear to roll uphill on their own.', estimatedTime: '0.5 hours', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=1000' }
        ]
    },
    {
        id: '7',
        name: '👑 Mysore',
        location: 'Mysore, Karnataka',
        description: 'A historical palace and a royal residence at Mysore. Famous for its Dasara festival.',
        image: '/assets/mysore_palace.png',
        subPlaces: [
            { id: '701', name: 'Mysore Palace', description: 'One of the most magnificent palaces in India, a grand example of Indo-Saracenic architecture.', estimatedTime: '2-3 hours', image: 'https://images.unsplash.com/photo-1612810806563-4cb8a3330cf8?auto=format&fit=crop&q=80&w=1000' },
            { id: '702', name: 'Chamundi Hill', description: 'Offers a panoramic view of the city and houses the famous Chamundeshwari Temple at its peak.', estimatedTime: '2 hours', image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&q=80&w=1000' },
            { id: '703', name: 'Brindavan Gardens', description: 'A terrace garden famous for its symmetric design and the mesmerizing musical fountain show.', estimatedTime: '2-3 hours', image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&q=80&w=1000' },
            { id: '704', name: 'St. Philomena\'s Church', description: 'A Neogothic church inspired by the Cologne Cathedral, known for its towering spires and stained glass.', estimatedTime: '1 hour', image: 'https://images.unsplash.com/photo-1548013146-5c4b8b6c4c47?auto=format&fit=crop&q=80&w=1000' }
        ]
    },
    {
        id: '8',
        name: '🏛️ Hampi',
        location: 'Hampi, Karnataka',
        description: 'UNESCO World Heritage site featuring ruins of the Vijayanagara Empire.',
        image: 'https://images.unsplash.com/photo-1620766182966-c6eb5ed2b788?auto=format&fit=crop&w=1000&q=80',
        subPlaces: [
            { id: '801', name: 'Virupaksha Temple', description: 'The oldest functional temple in India, dedicated to Lord Shiva and known for its towering gopuram.', estimatedTime: '1.5 hours', image: 'https://images.unsplash.com/photo-1620766182966-c6eb5ed2b788?auto=format&fit=crop&q=80&w=1000' },
            { id: '802', name: 'Vittala Temple', description: 'A 16th-century structure famous for its musical pillars and the iconic stone chariot.', estimatedTime: '2 hours', image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&q=80&w=1000' },
            { id: '803', name: 'Lotus Mahal', description: 'A delicate, two-story pavilion featuring an architectural blend of Hindu and Islamic styles.', estimatedTime: '1 hour', image: 'https://images.unsplash.com/photo-1581427515093-9c84e1bba8f0?auto=format&fit=crop&q=80&w=1000' },
            { id: '804', name: 'Matanga Hill', description: 'The highest point in Hampi, offering breathtaking sunrise and sunset views over the ruins.', estimatedTime: '2 hours', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=1000' }
        ]
    },
    {
        id: '9',
        name: '🌿 Coorg',
        location: 'Coorg, Karnataka',
        description: 'The Scotland of India, known for its coffee plantations and misty hills.',
        image: '/assets/coorg_landscape.png',
        subPlaces: [
            { id: '901', name: 'Abbey Falls', description: 'A picturesque waterfall hidden amidst spice and coffee plantations.', estimatedTime: '1 hour', image: 'https://images.unsplash.com/photo-1533130061792-64b345e4a833?auto=format&fit=crop&q=80&w=1000' },
            { id: '902', name: 'Raja\'s Seat', description: 'A scenic viewpoint where the Kings of Coorg used to watch the sunset.', estimatedTime: '1.5 hours', image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&q=80&w=1000' },
            { id: '903', name: 'Dubare Elephant Camp', description: 'An eco-tourism site on the banks of River Kaveri where you can interact with and bathe elephants.', estimatedTime: '2-3 hours', image: 'https://images.unsplash.com/photo-1585087905333-fb8e27741c26?auto=format&fit=crop&q=80&w=1000' },
            { id: '904', name: 'Talakaveri', description: 'Considered the source of the river Kaveri, located on the Brahmagiri hills.', estimatedTime: '2 hours', image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1000' }
        ]
    }
];

const DATA_VERSION = '2.3'; // Fixed broken subplace image URLs

export const storageService = {
    // Initialize data if empty or outdated
    initialize: () => {
        const storedVersion = localStorage.getItem('travel_darshak_data_version');

        if (!localStorage.getItem(STORAGE_KEYS.USERS) || storedVersion !== DATA_VERSION) {
            localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(INITIAL_USERS));
        }
        if (!localStorage.getItem(STORAGE_KEYS.GUIDES) || storedVersion !== DATA_VERSION) {
            localStorage.setItem(STORAGE_KEYS.GUIDES, JSON.stringify(INITIAL_GUIDES));
        }

        // Force refresh places if version mismatch
        if (!localStorage.getItem(STORAGE_KEYS.PLACES) || storedVersion !== DATA_VERSION) {
            localStorage.setItem(STORAGE_KEYS.PLACES, JSON.stringify(INITIAL_PLACES));
            localStorage.setItem('travel_darshak_data_version', DATA_VERSION);
        }
        if (!localStorage.getItem(STORAGE_KEYS.BOOKINGS)) {
            const initialBookings = [
                {
                    id: '101',
                    touristId: '2',
                    guideId: '1',
                    placeId: '1',
                    touristName: 'John Doe',
                    guideName: 'Jane Guide',
                    placeName: 'Taj Mahal, Agra',
                    date: new Date(Date.now() - 86400000 * 5).toISOString(), // 5 days ago
                    status: 'COMPLETED',
                    itinerary: [
                        { id: '1', name: 'Taj Mahal, Agra' },
                        { id: '401', name: 'Agra Fort', description: 'Historical fort', image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523' }
                    ]
                },
                {
                    id: '102',
                    touristId: '4', // Mock extra user
                    guideId: '1',
                    placeId: '3',
                    touristName: 'Alice Smith',
                    guideName: 'Jane Guide',
                    placeName: 'Jaipur City Palace',
                    date: new Date().toISOString(),
                    status: 'PENDING'
                }
            ];
            localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(initialBookings));
        }
    },

    // User Operations
    getUsers: () => JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]'),

    saveUser: (user) => {
        const users = storageService.getUsers();
        users.push(user);
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
        return user;
    },

    findUserByEmail: (email) => {
        const users = storageService.getUsers();
        return users.find(u => u.email === email);
    },

    updateUser: (updatedUser) => {
        const users = storageService.getUsers();
        const index = users.findIndex(u => u.id === updatedUser.id);
        if (index !== -1) {
            users[index] = { ...users[index], ...updatedUser };
            localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));

            // Update current user session if it's the same user
            const currentUser = storageService.getCurrentUser();
            if (currentUser && currentUser.id === updatedUser.id) {
                localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(users[index]));
            }
            return users[index];
        }
        return null;
    },

    // Guide Operations
    getGuides: () => JSON.parse(localStorage.getItem(STORAGE_KEYS.GUIDES) || '[]'),

    saveGuide: (guide) => {
        const guides = storageService.getGuides();
        // Check if update or new
        const index = guides.findIndex(g => g.id === guide.id);
        if (index >= 0) {
            guides[index] = guide;
        } else {
            guides.push(guide);
        }
        localStorage.setItem(STORAGE_KEYS.GUIDES, JSON.stringify(guides));
        return guide;
    },

    getGuideById: (id) => {
        const guides = storageService.getGuides();
        return guides.find(g => g.id === id);
    },

    getGuideByUserId: (userId) => {
        const guides = storageService.getGuides();
        return guides.find(g => g.userId === userId);
    },

    updateGuideProfile: (userId, updates) => {
        const guides = storageService.getGuides();
        const index = guides.findIndex(g => g.userId === userId);
        if (index !== -1) {
            guides[index] = { ...guides[index], ...updates };
            localStorage.setItem(STORAGE_KEYS.GUIDES, JSON.stringify(guides));
            return guides[index];
        }
        return null;
    },

    // Place Operations
    getPlaces: () => JSON.parse(localStorage.getItem(STORAGE_KEYS.PLACES) || '[]'),

    getPlaceById: (id) => {
        const places = storageService.getPlaces();
        return places.find(p => p.id === id);
    },

    // Booking Operations
    getBookings: () => JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKINGS) || '[]'),

    createBooking: (booking) => {
        const bookings = storageService.getBookings();
        const newBooking = {
            id: Date.now().toString(),
            status: 'PENDING', // PENDING, ACCEPTED, REJECTED, PLANNING, COMPLETED
            date: new Date().toISOString(),
            ...booking
        };
        bookings.push(newBooking);
        localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
        return newBooking;
    },

    updateBookingStatus: (id, status) => {
        const bookings = storageService.getBookings();
        const index = bookings.findIndex(b => b.id === id);
        if (index !== -1) {
            bookings[index].status = status;
            localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
            return bookings[index];
        }
        return null;
    },

    // Auth Operations
    login: (email, password) => {
        const user = storageService.findUserByEmail(email);
        if (user && user.password === password) {
            localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
            return user;
        }
        throw new Error('Invalid credentials');
    },

    logout: () => {
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    },

    getCurrentUser: () => {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER));
    },

    // Cart Operations
    getCart: () => JSON.parse(localStorage.getItem(STORAGE_KEYS.CART) || '[]'),

    addToCart: (place) => {
        const cart = storageService.getCart();
        if (!cart.find(item => item.id === place.id)) {
            cart.push(place);
            localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
        }
        return cart;
    },

    removeFromCart: (placeId) => {
        const cart = storageService.getCart();
        const updatedCart = cart.filter(item => item.id !== placeId);
        localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(updatedCart));
        return updatedCart;
    },

    clearCart: () => {
        localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify([]));
    }
};
