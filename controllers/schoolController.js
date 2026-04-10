const { getPool } = require('../config/db');
const { validateSchoolPayload, validateCoordinates } = require('../utils/validation');
const { calculateDistance } = require('../utils/geo');

async function addSchool(req, res) {
  // console.log("body:", req.body); 
  let validation = validateSchoolPayload(req.body || {});

  if (!validation.valid) {
    return res.status(400).json({
      error: 'Validation failed',
      details: validation.errors,
    });
  }

  try {
    const pool = getPool();

    // Check for duplicate school
    const [existingSchools] = await pool.execute(
      'SELECT id FROM schools WHERE name = ? AND address = ?',
      [validation.data.name, validation.data.address]
    );

    if (existingSchools.length > 0) {
      return res.status(409).json({
        error: 'Duplicate school',
        message :"school already present in database"
      });
    }

    const [result] = await pool.execute(
      'INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)',
      [validation.data.name, validation.data.address, validation.data.latitude, validation.data.longitude]
    );

    res.status(201).json({
      success: true,
      msg: 'School added successfully',
      data: {
        id: result.insertId,
        ...validation.data,
      },
    });
  } catch (e) {
    console.error(e);
    return res.status(500).send('Failed to add school');
  }
}

async function listSchools(req, res) {
  const validation = validateCoordinates(req.query || {});

  if (!validation.valid) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: validation.errors,
    });
  }

  try {
    const pool = getPool();
    const [rows] = await pool.query('SELECT id, name, address, latitude, longitude FROM schools');

    const schools = rows.map((s) => ({
      id: s.id,
      name: s.name,
      address: s.address,
      latitude: s.latitude,
      longitude: s.longitude,
      distance: calculateDistance(
        validation.data.latitude,
        validation.data.longitude,
        s.latitude,
        s.longitude
      ),
    }));
    
    // sort by distance ascending
    schools.sort((a, b) => a.distance - b.distance);

    return res.status(200).json({
      success: true,
      data: schools,
      total: schools.length
    });
  } catch (error) {
    console.log('Error in listSchools:', error);
    return res.status(500).json({ err: 'Internal Server Error' });
  }
}
module.exports = {
  addSchool,
  listSchools
};