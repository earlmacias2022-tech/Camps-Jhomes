import {
  createAccommodation,
  createAccommodationImage,
  deleteAccommodation,
  deleteAccommodationImage,
  findAccommodationImage,
  findAccommodationImageById,
  findActiveAccommodations,
  findAllAccommodations,
  setAccommodationActive,
  updateAccommodation,
} from '../models/accommodation.model.js';

export const ACCOMMODATION_CATEGORIES = [
  { id: 'tent-camping', label: 'Tent Camping' },
  { id: 'private-stays', label: 'Private Accommodation' },
  { id: 'family-packages', label: 'Family Packages' },
];

const MAX_IMAGE_SIZE_BYTES = 10 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

function parseUploadedImage(dataUrl) {
  if (!dataUrl) return { imageData: null, imageMimeType: null, imageSizeBytes: null };
  if (typeof dataUrl !== 'string') return { error: 'Choose a JPEG, PNG, or WebP photo.' };

  const match = dataUrl.match(/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/]+={0,2})$/);
  if (!match || !ALLOWED_IMAGE_TYPES.includes(match[1])) {
    return { error: 'Choose a JPEG, PNG, or WebP photo.' };
  }

  const imageData = Buffer.from(match[2], 'base64');
  if (!imageData.length || imageData.length > MAX_IMAGE_SIZE_BYTES) {
    return { error: 'Each photo must be smaller than or equal to 10 MB.' };
  }

  const isJpeg = imageData[0] === 0xff && imageData[1] === 0xd8 && imageData[2] === 0xff;
  const isPng = imageData.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  const isWebp = imageData.toString('ascii', 0, 4) === 'RIFF' &&
    imageData.toString('ascii', 8, 12) === 'WEBP';
  const signatureMatches =
    (match[1] === 'image/jpeg' && isJpeg) ||
    (match[1] === 'image/png' && isPng) ||
    (match[1] === 'image/webp' && isWebp);
  if (!signatureMatches) {
    return { error: 'The selected file does not match its image type.' };
  }

  return {
    imageData,
    imageMimeType: match[1],
    imageSizeBytes: imageData.length,
  };
}

function toClientAccommodation(row) {
  const images = [
    ...(row.imageMimeType ? [{
      id: null,
      mimeType: row.imageMimeType,
      sizeBytes: row.imageSizeBytes,
      url: `/api/accommodations/${row.id}/image`,
    }] : []),
    ...(row.images ?? []).map((image) => ({
      id: image.id,
      mimeType: image.mimeType,
      sizeBytes: image.sizeBytes,
      url: `/api/accommodations/${row.id}/images/${image.id}`,
    })),
  ];
  return {
    ...row,
    images,
    price: row.priceAmountMinor == null ? null : row.priceAmountMinor / 100,
    extraGuestPrice:
      row.extraGuestAmountMinor == null ? null : row.extraGuestAmountMinor / 100,
    hasUploadedImage: images.length > 0,
  };
}

function parseOptionalInteger(value) {
  if (value === '' || value == null) return null;
  const parsed = Number(value);
  return Number.isInteger(parsed) ? parsed : Number.NaN;
}

function parseOptionalMoney(value) {
  if (value === '' || value == null) return null;
  const parsed = Number(value);
  if (
    !Number.isFinite(parsed) ||
    parsed < 0 ||
    parsed * 100 > 2147483647 ||
    !/^\d+(\.\d{1,2})?$/.test(String(value))
  ) {
    return Number.NaN;
  }
  return Math.round(parsed * 100);
}

function validateAccommodation(body) {
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const description = typeof body?.description === 'string' ? body.description.trim() : '';
  const category = body?.category;
  const pricingBasis = typeof body?.pricingBasis === 'string'
    ? body.pricingBasis.trim()
    : '';
  const priceAmountMinor = parseOptionalMoney(body?.price);
  const minGuests = parseOptionalInteger(body?.minGuests);
  const maxGuests = parseOptionalInteger(body?.maxGuests);
  const extraGuestAmountMinor = parseOptionalMoney(body?.extraGuestPrice);
  const removeLegacyImage = body?.removeLegacyImage === true;

  if (!name || name.length > 100) {
    return { error: 'Enter a name with no more than 100 characters.' };
  }
  if (!description || description.length > 2000) {
    return { error: 'Enter a description with no more than 2,000 characters.' };
  }
  if (!ACCOMMODATION_CATEGORIES.some((item) => item.id === category)) {
    return { error: 'Choose a valid accommodation category.' };
  }
  if (!pricingBasis || pricingBasis.length > 50) {
    return { error: 'Enter a pricing basis with no more than 50 characters.' };
  }
  if (priceAmountMinor === null || !Number.isFinite(priceAmountMinor) || priceAmountMinor <= 0) {
    return { error: 'Enter a valid price greater than zero, with up to two decimal places.' };
  }
  if (
    (minGuests === null) !== (maxGuests === null) ||
    (minGuests !== null && (!Number.isInteger(minGuests) || minGuests < 1 || minGuests > 2147483647)) ||
    (maxGuests !== null && (!Number.isInteger(maxGuests) || maxGuests < minGuests || maxGuests > 2147483647))
  ) {
    return { error: 'Enter both guest capacity values, with a maximum at least as large as the minimum, or leave both blank.' };
  }
  if (extraGuestAmountMinor !== null && !Number.isFinite(extraGuestAmountMinor)) {
    return { error: 'Enter a valid additional guest price, or leave it blank.' };
  }
  return {
    value: {
      name,
      description,
      category,
      pricingBasis,
      priceAmountMinor,
      minGuests,
      maxGuests,
      extraGuestAmountMinor,
      imageKey: null,
      imageData: null,
      imageMimeType: null,
      imageSizeBytes: null,
      removeLegacyImage,
    },
  };
}

function handleDatabaseError(error, response, action) {
  if (error.code === '23505') {
    response.status(409).json({ error: 'An accommodation with this information already exists.' });
    return;
  }
  console.error(`${action} failed:`, error.message);
  response.status(500).json({ error: `Unable to ${action} accommodation.` });
}

export async function listPublicAccommodations(_request, response) {
  try {
    const rows = await findActiveAccommodations();
    response.json({ accommodations: rows.map(toClientAccommodation) });
  } catch (error) {
    handleDatabaseError(error, response, 'load');
  }
}

export async function listAdminAccommodations(_request, response) {
  try {
    const rows = await findAllAccommodations();
    response.json({ accommodations: rows.map(toClientAccommodation) });
  } catch (error) {
    handleDatabaseError(error, response, 'load');
  }
}

export async function createAccommodationRecord(request, response) {
  const validation = validateAccommodation(request.body);
  if (validation.error) {
    response.status(400).json({ error: validation.error });
    return;
  }

  try {
    const accommodation = await createAccommodation(validation.value);
    response.status(201).json({ accommodation: toClientAccommodation(accommodation) });
  } catch (error) {
    handleDatabaseError(error, response, 'create');
  }
}

export async function updateAccommodationRecord(request, response) {
  const validation = validateAccommodation(request.body);
  if (validation.error) {
    response.status(400).json({ error: validation.error });
    return;
  }

  try {
    const accommodation = await updateAccommodation(request.params.id, validation.value);
    if (!accommodation) {
      response.status(404).json({ error: 'Accommodation not found.' });
      return;
    }
    response.json({ accommodation: toClientAccommodation(accommodation) });
  } catch (error) {
    if (error.code === '22P02') {
      response.status(400).json({ error: 'Invalid accommodation ID.' });
      return;
    }
    handleDatabaseError(error, response, 'update');
  }
}

export async function setAccommodationStatus(request, response) {
  const active = request.body?.active;
  if (typeof active !== 'boolean') {
    response.status(400).json({ error: 'Choose whether the accommodation is active.' });
    return;
  }

  try {
    const accommodation = await setAccommodationActive(request.params.id, active);
    if (!accommodation) {
      response.status(404).json({ error: 'Accommodation not found.' });
      return;
    }
    response.json({ accommodation: toClientAccommodation(accommodation) });
  } catch (error) {
    if (error.code === '22P02') {
      response.status(400).json({ error: 'Invalid accommodation ID.' });
      return;
    }
    handleDatabaseError(error, response, 'update status for');
  }
}

export async function permanentlyDeleteAccommodation(request, response) {
  try {
    const deleted = await deleteAccommodation(request.params.id);
    if (!deleted) {
      response.status(404).json({ error: 'Accommodation not found.' });
      return;
    }
    response.status(204).end();
  } catch (error) {
    if (error.code === '22P02') {
      response.status(400).json({ error: 'Invalid accommodation ID.' });
      return;
    }
    handleDatabaseError(error, response, 'delete');
  }
}

export async function getAccommodationImage(request, response) {
  try {
    const image = await findAccommodationImage(request.params.id);
    if (!image?.imageData || !ALLOWED_IMAGE_TYPES.includes(image.imageMimeType)) {
      response.status(404).end();
      return;
    }

    response.setHeader('Content-Type', image.imageMimeType);
    response.setHeader('Content-Length', image.imageData.length);
    response.setHeader('Cache-Control', 'public, max-age=300');
    response.setHeader('X-Content-Type-Options', 'nosniff');
    response.end(image.imageData);
  } catch (error) {
    if (error.code === '22P02') {
      response.status(400).json({ error: 'Invalid accommodation ID.' });
      return;
    }
    handleDatabaseError(error, response, 'load image for');
  }
}

export async function uploadAccommodationImage(request, response) {
  if (!request.body?.imageData) {
    response.status(400).json({ error: 'Choose a photo to upload.' });
    return;
  }
  const image = parseUploadedImage(request.body?.imageData);
  if (image.error) {
    response.status(400).json({ error: image.error });
    return;
  }

  try {
    const record = await createAccommodationImage(request.params.id, image);
    if (!record) {
      response.status(404).json({ error: 'Accommodation not found.' });
      return;
    }
    response.status(201).json({
      image: {
        id: record.id,
        mimeType: record.mimeType,
        sizeBytes: record.sizeBytes,
        url: `/api/accommodations/${record.accommodationId}/images/${record.id}`,
      },
    });
  } catch (error) {
    if (error.code === '22P02') {
      response.status(400).json({ error: 'Invalid accommodation ID.' });
      return;
    }
    handleDatabaseError(error, response, 'upload image to');
  }
}

export async function getAccommodationImageRecord(request, response) {
  try {
    const image = await findAccommodationImageById(request.params.id, request.params.imageId);
    if (!image || !ALLOWED_IMAGE_TYPES.includes(image.mimeType)) {
      response.status(404).end();
      return;
    }
    response.setHeader('Content-Type', image.mimeType);
    response.setHeader('Content-Length', image.imageData.length);
    response.setHeader('Cache-Control', 'public, max-age=300');
    response.setHeader('X-Content-Type-Options', 'nosniff');
    response.end(image.imageData);
  } catch (error) {
    if (error.code === '22P02') {
      response.status(400).json({ error: 'Invalid image ID.' });
      return;
    }
    handleDatabaseError(error, response, 'load accommodation image');
  }
}

export async function permanentlyDeleteAccommodationImage(request, response) {
  try {
    const deleted = await deleteAccommodationImage(request.params.id, request.params.imageId);
    if (!deleted) {
      response.status(404).json({ error: 'Accommodation photo not found.' });
      return;
    }
    response.status(204).end();
  } catch (error) {
    if (error.code === '22P02') {
      response.status(400).json({ error: 'Invalid image ID.' });
      return;
    }
    handleDatabaseError(error, response, 'delete accommodation image');
  }
}
