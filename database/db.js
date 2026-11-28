const dotenv = require('dotenv');
dotenv.config({path : '../.env'}); 
const {Pool} = require('pg');

console.log('Password loaded:', Boolean(process.env.DB_PASSWORD));


let pool;

if(process.env.NODE_ENV === 'production') {
    pool = new Pool({
        connectionString:process.env.RENDER_DATABASE_URL
    });
} else{
pool = new Pool({
user:'postgres',
host:'localhost',
database: 'coastal_bites',
password: process.env.DB_PASSWORD,
port: 5432
});
}
 

module.exports = pool;
