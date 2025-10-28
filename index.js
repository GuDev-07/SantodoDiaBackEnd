//const {Person} = require('./person');

const dotenv = require('dotenv');
const connectToDatabase = require('./src/database/conect');

dotenv.config();
require('./modules/express'); //chamda o express js

connectToDatabase();

