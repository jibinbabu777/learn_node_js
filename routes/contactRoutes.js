const express = require('express')
const router = express.Router()



// Import controller functions
const {
    getAllContacts,
    getContactById,
    createContact,
    updateContactById,
    deleteContactById
} = require('../controllers/contactsController');

// Define a route to get all contacts
router.route('/').get(getAllContacts);

// Create a new contact (without specifying an ID)
router.route('/').post(createContact);

// Get a contact by ID
router.route('/:id').get(getContactById);

// Update a contact by ID
router.route('/:id').put(updateContactById);

// Delete a contact by ID
router.route('/:id').delete(deleteContactById);

module.exports = router;