const mongoose =  require('mongoose');
const test = new mongoose.Schema({
    username: {type: String, required: true},
});
const testschema = mongoose.model('testschema', test);
module.exports = testschema;