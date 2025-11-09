const { v4: uuidv4 } = require('uuid');


const generateSessionId = () => {
  const timestamp = Date.now();
  const randomString = uuidv4().substr(0, 8);
  return `session_${timestamp}_${randomString}`;
};


const generateUserUrl = (baseUrl, uniqueId) => {
  return `${baseUrl}?session=${uniqueId}`;
};

module.exports = {
  generateSessionId,
  generateUserUrl
};