const Employee = require('../models/Employee');

exports.getAll = async (_req, res) => {
    const list = await Employee.find().lean();
    return res.status(200).json(list);
};

exports.create = async (req, res) => {
    const emp = await Employee.create({
        ...req.body,
        profile_picture: req.file ? req.file.path : null,
    });
    return res.status(201).json({ message: 'Employee created', employee_id: emp._id });
};

exports.getById = async (req, res) => {
    const emp = await Employee.findById(req.params.eid).lean();
    if (!emp) return res.status(404).json({ message: 'Employee not found' });
    return res.status(200).json(emp);
};

exports.update = async (req, res) => {
    const updateData = {
        ...req.body,
        updated_at: Date.now()
    };

    if (req.file) updateData.profile_picture = req.file.path;

    const emp = await Employee.findByIdAndUpdate(req.params.eid, updateData, { new: true });
    if (!emp) return res.status(404).json({ message: 'Employee not found' });

    return res.status(200).json({ message: 'Employee updated successfully.' });
};

exports.remove = async (req, res) => {
    const deleted = await Employee.findByIdAndDelete(req.params.eid);
    if (!deleted) return res.status(404).json({ message: 'Employee not found' });
    return res.status(204).send();
};

// NEW SEARCH FUNCTION
exports.search = async (req, res) => {
    const query = {};

    if (req.query.department) query.department = req.query.department;
    if (req.query.position) query.position = req.query.position;

    const results = await Employee.find(query).lean();
    return res.status(200).json(results);
};