const Model = require("../models/Transaction");
const getUserId = (req) => req.user._id || req.user.id || req.user;
exports.getAll = async (req, res) => { try { res.json(await Model.find({ user: getUserId(req) })); } catch (e) { res.status(500).json({ message: e.message }); } };
exports.create = async (req, res) => { try { res.status(201).json(await Model.create({ ...req.body, user: getUserId(req) })); } catch (e) { res.status(400).json({ message: e.message }); } };
exports.update = async (req, res) => { try { const item = await Model.findOneAndUpdate({ _id: req.params.id, user: getUserId(req) }, req.body, { new: true }); if (!item) return res.status(404).json({ message: "Not found" }); res.json(item); } catch (e) { res.status(400).json({ message: e.message }); } };
exports.remove = async (req, res) => { try { await Model.findOneAndDelete({ _id: req.params.id, user: getUserId(req) }); res.json({ message: "Deleted" }); } catch (e) { res.status(500).json({ message: e.message }); } };
