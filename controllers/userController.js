const UserModel = require('../models/User')

// --------------------------------------------------------------------------------------------------------------

const loginUser = async (req, res) => {

    const { userId, password } = req.body;

    try {
        const userExists = await UserModel.findOne({ userId })
        if (!userExists) {
            return res.status(401).json({ message: 'User not found.' })
        }
        if (password !== userExists.password) {
            return res.status(401).json({ message: 'Password is Invalid.' })
        }
        return res.status(200).json({ status: 200, message: 'Login Successful' })
    } catch (error) {
        console.error('Error in Loggin User : ', error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
}

// --------------------------------------------------------------------------------------------------------------

module.exports = { loginUser }