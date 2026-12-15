import {
  findAdminDayTours,
  findPublicDayTours,
  updateDayTour,
} from '../models/day-tour.model.js';

function toClientOption(row) {
  return {
    id: row.slug,
    name: row.name,
    description: row.description,
    duration: row.durationLabel,
    price: row.priceAmountMinor / 100,
    pricingBasis: row.pricingBasis,
    note: row.note,
    updatedAt: row.updatedAt,
  };
}

function parsePrice(value) {
  const amount = Number(value);
  if (
    !Number.isFinite(amount) || amount <= 0 || amount * 100 > 2147483647 ||
    !/^\d+(\.\d{1,2})?$/.test(String(value))
  ) return null;
  return Math.round(amount * 100);
}

function validateDayTour(body) {
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const description = typeof body?.description === 'string' ? body.description.trim() : '';
  const duration = typeof body?.duration === 'string' ? body.duration.trim() : '';
  const note = typeof body?.note === 'string' ? body.note.trim() : '';
  const priceAmountMinor = parsePrice(body?.price);

  if (!name || name.length > 100) return { error: 'Enter a name with no more than 100 characters.' };
  if (!description || description.length > 2000) return { error: 'Enter a description with no more than 2,000 characters.' };
  if (!duration || duration.length > 100) return { error: 'Enter a duration with no more than 100 characters.' };
  if (note.length > 500) return { error: 'Keep the note under 500 characters.' };
  if (priceAmountMinor === null) return { error: 'Enter a valid price greater than zero, with up to two decimal places.' };

  return { value: { name, description, duration, note, priceAmountMinor } };
}

function handleDatabaseError(error, response, action) {
  console.error(`Day-tour ${action} failed:`, error.message);
  response.status(500).json({ error: `Unable to ${action} day-tour options.` });
}

export async function listPublicDayTours(_request, response) {
  try {
    const options = await findPublicDayTours();
    response.json({ options: options.map(toClientOption) });
  } catch (error) {
    handleDatabaseError(error, response, 'load');
  }
}

export async function listAdminDayTours(_request, response) {
  try {
    const options = await findAdminDayTours();
    response.json({ options: options.map(toClientOption) });
  } catch (error) {
    handleDatabaseError(error, response, 'load');
  }
}

export async function updateDayTourRecord(request, response) {
  const validation = validateDayTour(request.body);
  if (validation.error) {
    response.status(400).json({ error: validation.error });
    return;
  }

  try {
    const option = await updateDayTour(request.params.slug, validation.value);
    if (!option) {
      response.status(404).json({ error: 'Day-tour option not found.' });
      return;
    }
    response.json({ option: toClientOption(option) });
  } catch (error) {
    handleDatabaseError(error, response, 'update');
  }
}
