// contactsController.js
// Controller functions for contact routes

const asyncHandler = require('express-async-handler');

// Get all contacts
const getAllContacts = asyncHandler(async (req, res) => {
    console.log(req.body)
    res.status(200).json({ message: 'Get all contacts' });
});

// Get a contact by ID
const getContactById = asyncHandler(async (req, res) => {
    const { id } = req.params;
    res.status(200).json({ message: `Get contact with id ${id}` });
});

// Create a new contact (without specifying an ID)
const createContact = asyncHandler(async (req, res) => {
    const { name, phone } = req.body;
    console.log(req.body);
    if (!name || !phone) {
        res.status(400)
        throw new Error('Name and phone are required');
    }
    res.status(201).json({ message: 'Create new contact' });
});

// Update a contact by ID
const updateContactById = asyncHandler(async (req, res) => {
    const { id } = req.params;
    res.status(200).json({ message: `Update contact with id ${id}` });
});

// Delete a contact by ID
const deleteContactById = asyncHandler(async (req, res) => {
    const { id } = req.params;
    res.status(200).json({ message: `Delete contact with id ${id}` });
});

module.exports = {
    getAllContacts,
    getContactById,
    createContact,
    updateContactById,
    deleteContactById
};
