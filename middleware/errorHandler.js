const errorHandler = (err, req, res, next) => {
  // Add cases based on statusCode
  switch (err.statusCode) {
    case 400:
      res.status(400).json({ message: 'Bad Request' });
      break;
    case 404:
      res.status(404).json({ message: 'Not Found' });
      break;
    case 500:
      res.status(500).json({ message: 'Internal Server Error' });
      break;
    
    default:
      res.status(500).json({ message: 'Error' });
  }
};

module.exports = errorHandler;
