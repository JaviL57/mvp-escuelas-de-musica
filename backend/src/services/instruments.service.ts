import { readCollection, writeCollection } from "./data-store.service";
import { Instrument, InstrumentState, Loan, LoanStatus } from "../types";

const INSTRUMENTS_FILE = "instruments.json";
const LOANS_FILE = "loans.json";

// Comentario: servicio simple para gestionar instrumentos y préstamos sobre JSON.

export async function getAllInstruments(): Promise<Instrument[]> {
  return readCollection<Instrument>(INSTRUMENTS_FILE);
}

export async function getInstrumentById(
  id: string
): Promise<Instrument | undefined> {
  const instruments = await getAllInstruments();
  return instruments.find((i) => i.id === id);
}

export async function createInstrument(
  data: Omit<Instrument, "id">
): Promise<Instrument> {
  const instruments = await getAllInstruments();

  // Validar que el identificador interno sea único.
  const existsInternalId = instruments.some(
    (i) => i.internalId === data.internalId
  );
  if (existsInternalId) {
    throw new Error("Ya existe un instrumento con ese identificador interno.");
  }

  const newInstrument: Instrument = {
    ...data,
    id: `ins-${Date.now()}`
  };

  instruments.push(newInstrument);
  await writeCollection(INSTRUMENTS_FILE, instruments);
  return newInstrument;
}

export async function updateInstrument(
  id: string,
  data: Partial<Omit<Instrument, "id">>
): Promise<Instrument | null> {
  const instruments = await getAllInstruments();
  const index = instruments.findIndex((i) => i.id === id);
  if (index === -1) {
    return null;
  }

  // Si se actualiza el internalId, comprobamos unicidad.
  if (data.internalId) {
    const existsInternalId = instruments.some(
      (i) => i.internalId === data.internalId && i.id !== id
    );
    if (existsInternalId) {
      throw new Error("Ya existe un instrumento con ese identificador interno.");
    }
  }

  const updated: Instrument = { ...instruments[index], ...data, id };
  instruments[index] = updated;
  await writeCollection(INSTRUMENTS_FILE, instruments);
  return updated;
}

export async function getAllLoans(): Promise<Loan[]> {
  return readCollection<Loan>(LOANS_FILE);
}

export async function getLoanById(id: string): Promise<Loan | undefined> {
  const loans = await getAllLoans();
  return loans.find((l) => l.id === id);
}

export async function createLoan(
  instrumentId: string,
  beneficiaryName: string,
  startDate: string,
  expectedReturnDate: string
): Promise<Loan> {
  const instruments = await getAllInstruments();
  const loans = await getAllLoans();

  const instrument = instruments.find((i) => i.id === instrumentId);
  if (!instrument) {
    throw new Error("Instrumento no encontrado.");
  }

  if (instrument.state !== "AVAILABLE") {
    throw new Error("Solo se pueden prestar instrumentos disponibles.");
  }

  const existingActiveLoan = loans.find(
    (l) => l.instrumentId === instrumentId && l.status === "ACTIVE"
  );
  if (existingActiveLoan) {
    throw new Error("Este instrumento ya tiene un préstamo activo.");
  }

  const newLoan: Loan = {
    id: `loan-${Date.now()}`,
    instrumentId,
    beneficiaryName,
    startDate,
    expectedReturnDate,
    status: "ACTIVE"
  };

  loans.push(newLoan);

  // Actualizamos estado del instrumento a LOANED.
  instrument.state = "LOANED";
  await writeCollection(INSTRUMENTS_FILE, instruments);
  await writeCollection(LOANS_FILE, loans);

  return newLoan;
}

export async function returnLoan(
  loanId: string,
  returnDate: string,
  newInstrumentState: InstrumentState = "AVAILABLE",
  incidents?: string
): Promise<Loan | null> {
  const instruments = await getAllInstruments();
  const loans = await getAllLoans();

  const loanIndex = loans.findIndex((l) => l.id === loanId);
  if (loanIndex === -1) {
    return null;
  }

  const loan = loans[loanIndex];
  if (loan.status !== "ACTIVE") {
    throw new Error("El préstamo ya no está activo.");
  }

  const instrument = instruments.find((i) => i.id === loan.instrumentId);
  if (!instrument) {
    throw new Error("Instrumento no encontrado para este préstamo.");
  }

  const updatedLoan: Loan = {
    ...loan,
    status: "RETURNED",
    returnDate,
    incidents: incidents ?? loan.incidents
  };

  loans[loanIndex] = updatedLoan;

  // Actualizamos estado del instrumento según lo indicado.
  instrument.state = newInstrumentState;

  await writeCollection(LOANS_FILE, loans);
  await writeCollection(INSTRUMENTS_FILE, instruments);

  return updatedLoan;
}
