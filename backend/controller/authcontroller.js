const utils = require('util')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const conn = require('../config')
const query = utils.promisify(conn.query).bind(conn)
const signup = async (req, res) => {
    const { name, email, password } = req.body
    if (!name || !email || !password) {
        return res.status(401).json({ msg: 'all fields are required' })
    }
    try {
        let sql = "SELECT * FROM auth WHERE email=?";
        const result = await query(sql, [email])
        console.log(result)
        if (result.length != 0) {
            return res.status(401).json({ msg: 'user already exist' })
        }
        const hashedpassword = await bcrypt.hash(password, 10)
        const usersql = `insert into users(name) values(?)`;
        let insertquery = await query(usersql, [name])
        const userid = insertquery.insertId
        const authinsert = "insert into auth(userid,email, password) values(?,?,?)"
        const authquery = await query(authinsert, [userid, email, hashedpassword])
        if (authquery.insertId) {
            return res.status(201).json({ msg: 'user registered succeesfuly' })
        }
    } catch (err) {
        return res.status(500).json({ msg:err })
    }
}

module.exports = { signup }