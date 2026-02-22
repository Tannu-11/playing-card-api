const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse incoming JSON data from Postman
app.use(express.json());

// In-memory "database" to store our cards
let cards = [
    {
        id: 1,
        suit: "hearts",
        value: "ace",
        collection: "vintage"
    }
];

// Helper to generate a unique ID (mimicking the "171836785992" from your screenshot)
const generateId = () => Date.now().toString();

// ==========================================
// API ROUTES
// ==========================================

// 1. GET /api/cards - Get all cards
app.get('/api/cards', (req, res) => {
    // Optional: Filter by collection if query parameter exists (e.g., ?collection=royal)
    const collectionQuery = req.query.collection;
    if (collectionQuery) {
        const filteredCards = cards.filter(c => c.collection === collectionQuery);
        return res.status(200).json(filteredCards);
    }
    
    res.status(200).json(cards);
});

// 2. POST /api/cards - Add a new card
app.post('/api/cards', (req, res) => {
    const { suit, value, collection } = req.body;

    // Validation to ensure no empty fields are sent
    if (!suit || !value || !collection) {
        return res.status(400).json({ error: "Please provide suit, value, and collection." });
    }

    const newCard = {
        id: generateId(),
        suit,
        value,
        collection
    };

    cards.push(newCard);
    res.status(201).json(newCard); // 201 Created
});

// 3. PUT /api/cards/:id - Update an existing card
app.put('/api/cards/:id', (req, res) => {
    const cardId = req.params.id;
    const { suit, value, collection } = req.body;

    const cardIndex = cards.findIndex(c => c.id.toString() === cardId.toString());

    if (cardIndex === -1) {
        return res.status(404).json({ error: "Card not found." });
    }

    // Update the card data
    cards[cardIndex] = {
        ...cards[cardIndex],
        suit: suit || cards[cardIndex].suit,
        value: value || cards[cardIndex].value,
        collection: collection || cards[cardIndex].collection
    };

    res.status(200).json(cards[cardIndex]);
});

// 4. DELETE /api/cards/:id - Delete a card by ID
app.delete('/api/cards/:id', (req, res) => {
    const cardId = req.params.id;
    const initialLength = cards.length;

    // Filter out the card with the given ID
    cards = cards.filter(c => c.id.toString() !== cardId.toString());

    if (cards.length === initialLength) {
        return res.status(404).json({ error: "Card not found." });
    }

    res.status(200).json({ message: `Card with ID ${cardId} deleted successfully.` });
});

// ==========================================
// START SERVER
// ==========================================
app.listen(PORT, () => {
    console.log(`Server is running fine! Try it on http://localhost:${PORT}`);
});