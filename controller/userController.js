const { request } = require('express');
const tClient = require('../config/tursoConfig');

const saveUser = async(req,res) => {
    const {user_id, user_login, user_pass, fname, lname, gender, user_level, branch_cd, email, registered, user_activation_key, isActive} = req.body;
    try {
        tClient.execute(
            "INSERT INTO users(user_id, user_login, user_pass, fname, lname, gender, user_level, branch_cd, email, registered, user_activation_key, isActive) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)", [user_id, user_login, user_pass, fname, lname, gender, user_level, branch_cd, email, registered, user_activation_key, isActive]
        );
        res.status(200).json({"success":true, "message":"Success!!"});
    } catch (error){
        console.log(error);
        res.status(500).json({"success":false, "message":error.message});
    }
}

const getAllUser = async(req,res) => {
  
    try {
        const result = await tClient.execute("SELECT * FROM users");
        res.status(200).json({"success":true, "data":result.rows});
    } catch (error){
        console.log(error);
        res.status(500).json({"success":false, "message":error.message});
    }
}

const getUserById = async (req, res) => {
    const { id } = req.params;

    try {
        const result = await tClient.execute({
            sql: "SELECT * FROM users WHERE user_id = ?",
            args: [id]
        });

        res.status(200).json({
            success: true,
            data: result.rows
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

const updateUser = async (req, res) => {

    const { id } = req.params;

    const {
        user_login,
        user_pass,
        fname,
        lname,
        gender,
        user_level,
        branch_cd,
        email,
        registered,
        user_activation_key,
        isActive
    } = req.body;

    try {

        await tClient.execute({
            sql: `UPDATE users
                  SET user_login=?,
                      user_pass=?,
                      fname=?,
                      lname=?,
                      gender=?,
                      user_level=?,
                      branch_cd=?,
                      email=?,
                      registered=?,
                      user_activation_key=?,
                      isActive=?
                  WHERE user_id=?`,
            args: [
                user_login,
                user_pass,
                fname,
                lname,
                gender,
                user_level,
                branch_cd,
                email,
                registered,
                user_activation_key,
                isActive,
                id
            ]
        });

        res.json({
            success: true,
            message: "User Updated Successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

}

const deleteUser = async (req, res) => {

    const { id } = req.params;

    try {

        await tClient.execute({
            sql: "DELETE FROM users WHERE user_id=?",
            args: [id]
        });

        res.json({
            success: true,
            message: "User Deleted Successfully"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    saveUser,
    getAllUser,
    getUserById,
    updateUser,
    deleteUser
}