const express = require('express');
const ctrl = require('../controllers/employeeController');
const auth = require('../middleware/auth');
const multer = require('multer');

const router = express.Router();

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads/'),
    filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

router.use(auth);

router.get('/employees', ctrl.getAll);
router.get('/employees/search', ctrl.search);
router.get('/employees/:eid', ctrl.getById);

router.post('/employees', upload.single('profile_picture'), ctrl.create);
router.put('/employees/:eid', upload.single('profile_picture'), ctrl.update);
router.delete('/employees/:eid', ctrl.remove);

module.exports = router;
