function isValidNumber(value) {
  return value !== null && value !== undefined && value !== '' && !Number.isNaN(Number(value));
}

function validateSchoolPayload(payload) {
  const errors = [];
  const name = typeof payload.name === 'string' ? payload.name.trim() : '';
  const address = typeof payload.address === 'string' ? payload.address.trim() : '';
  const latitude = Number(payload.latitude);
  const longitude = Number(payload.longitude);

  if (!name) {
    errors.push('name is required');
  }

  if (!address) {
    errors.push('address is required');
  }

  if (!isValidNumber(payload.latitude)) {
    errors.push('latitude must be a valid number');
  } else if (latitude < -90 || latitude > 90) {
    errors.push('latitude must be between -90 and 90');
  }

  if (!isValidNumber(payload.longitude)) {
    errors.push('longitude must be a valid number');
  } else if (longitude < -180 || longitude > 180) {
    errors.push('longitude must be between -180 and 180');
  }

  return {
    valid: errors.length === 0,
    errors,
    data: {
      name,
      address,
      latitude,
      longitude,
    },
  };
}

function validateCoordinates(query) {
  const errors = [];
  const latitude = Number(query.latitude);
  const longitude = Number(query.longitude);

  if (!isValidNumber(query.latitude)) {
    errors.push('latitude query parameter is required and must be a valid number');
  } else if (latitude < -90 || latitude > 90) {
    errors.push('latitude must be between -90 and 90');
  }

  if (!isValidNumber(query.longitude)) {
    errors.push('longitude query parameter is required and must be a valid number');
  } else if (longitude < -180 || longitude > 180) {
    errors.push('longitude must be between -180 and 180');
  }

  return {
    valid: errors.length === 0,
    errors,
    data: {
      latitude,
      longitude,
    },
  };
}

module.exports = {
  validateSchoolPayload,
  validateCoordinates,
};