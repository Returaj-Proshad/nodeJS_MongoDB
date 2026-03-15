const { ObjectId } = require("mongodb");

class UserModel {
  constructor({ _id, name, skill, createdAt }) {
    this._id = _id ? new ObjectId(_id) : new ObjectId();
    this.name = name;
    this.skill = skill;
    this.createdAt = createdAt || new Date();
  }
}

module.exports = UserModel;