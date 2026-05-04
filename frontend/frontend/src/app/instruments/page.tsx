"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AppLayout from "../../components/layout/AppLayout";
import { Instrument, Loan } from "../../lib/types";
import { getInstruments, getLoans } from "../../lib/api";

// Comentario: gestión básica de instrumentos y préstamos.
export default function InstrumentsPage() {
  const router = useRouter();
  const [instruments, setInstruments] = useState<Instrument[]>([]);
  const [loans, setLoans] = useState<Loan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [loanInstrumentId, setLoanInstrumentId] = useState("");
  const [beneficiaryName, setBeneficiaryName] = useState("");
  const [startDate, setStartDate] = useState("");
  const [expectedReturnDate, setExpectedReturnDate] = useState("");
  const [loanError, setLoanError] = useState("");
  const [loanSaving, setLoanSaving] = useState(false);

  const [returnLoanId, setReturnLoanId] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [returnError, setReturnError] = useState("");
  const [returnSaving, setReturnSaving] = useState(false);

  useEffect(() => {
    const token =
      typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (!token) {
      router.replace("/login");
      return;
    }

    const load = async () => {
      try {
        const [instData, loanData] = await Promise.all([
          getInstruments(),
          getLoans()
        ]);
        setInstruments(instData);
        setLoans(loanData);
        const available = instData.find((i) => i.state === "AVAILABLE");
        if (available) {
          setLoanInstrumentId(available.id);
        }
        const activeLoan = loanData.find((l) => l.status === "ACTIVE");
        if (activeLoan) {
          setReturnLoanId(activeLoan.id);
        }
      } catch (e: any) {
        setError(e.message || "Error al cargar instrumentos y préstamos.");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [router]);

  const handleCreateLoan = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoanError("");
    if (!loanInstrumentId || !beneficiaryName || !startDate || !expectedReturnDate) {
      setLoanError("Todos los campos son obligatorios para crear un préstamo.");
      return;
    }
    setLoanSaving(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000"}/instruments/${loanInstrumentId}/loans`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token") || ""}`
          },
          body: JSON.stringify({
            beneficiaryName,
            startDate,
            expectedReturnDate
          })
        }
      );
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.message || "Error al crear el préstamo.");
      }
      const newLoan: Loan = await res.json();
      setLoans((prev) => [...prev, newLoan]);
      setBeneficiaryName("");
      setStartDate("");
      setExpectedReturnDate("");
    } catch (err: any) {
      setLoanError(err.message || "Error al crear el préstamo.");
    } finally {
      setLoanSaving(false);
    }
  };

  const handleReturnLoan = async (e: React.FormEvent) => {
    e.preventDefault();
    setReturnError("");
    if (!returnLoanId || !returnDate) {
      setReturnError("Debes seleccionar un préstamo activo y una fecha.");
      return;
    }
    setReturnSaving(true);
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:4000"}/instruments/loans/${returnLoanId}/return`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token") || ""}`
          },
          body: JSON.stringify({
            returnDate,
            instrumentState: "AVAILABLE"
          })
        }
      );
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.message || "Error al registrar la devolución.");
      }
      const updated: Loan = await res.json();
      setLoans((prev) =>
        prev.map((l) => (l.id === updated.id ? updated : l))
      );
      setReturnDate("");
    } catch (err: any) {
      setReturnError(err.message || "Error al registrar la devolución.");
    } finally {
      setReturnSaving(false);
    }
  };

  const activeLoans = loans.filter((l) => l.status === "ACTIVE");

  return (
    <AppLayout>
      <h1 className="page-title">Instrumentos y préstamos</h1>

      {loading && <div className="alert alert--info">Cargando datos...</div>}
      {error && <div className="alert alert--error">{error}</div>}

      {!loading && !error && (
        <>
          <div className="card">
            <h2 style={{ margin: "0 0 10px 0" }}>Inventario de instrumentos</h2>
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Identificador interno</th>
                  <th>Tipo</th>
                  <th>Centro</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {instruments.map((inst) => (
                  <tr key={inst.id}>
                    <td>{inst.id}</td>
                    <td>{inst.internalId}</td>
                    <td>{inst.type}</td>
                    <td>{inst.centerId}</td>
                    <td>{inst.state}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="spacer" />

          <div className="card">
            <h2 style={{ margin: "0 0 10px 0" }}>Crear préstamo</h2>

            <form onSubmit={handleCreateLoan} className="form">
              <div className="row">
                <div className="field" style={{ minWidth: 260, flex: "1 1 260px" }}>
                  <label>Instrumento disponible</label>
                  <select
                    value={loanInstrumentId}
                    onChange={(e) => setLoanInstrumentId(e.target.value)}
                  >
                    <option value="">Selecciona...</option>
                    {instruments
                      .filter((i) => i.state === "AVAILABLE")
                      .map((inst) => (
                        <option key={inst.id} value={inst.id}>
                          {inst.internalId} - {inst.type}
                        </option>
                      ))}
                  </select>
                </div>

                <div className="field" style={{ minWidth: 220, flex: "1 1 220px" }}>
                  <label>Beneficiario/a</label>
                  <input
                    type="text"
                    value={beneficiaryName}
                    onChange={(e) => setBeneficiaryName(e.target.value)}
                  />
                </div>

                <div className="field" style={{ minWidth: 180, flex: "1 1 180px" }}>
                  <label>Fecha préstamo</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                </div>

                <div className="field" style={{ minWidth: 220, flex: "1 1 220px" }}>
                  <label>Fecha prevista devolución</label>
                  <input
                    type="date"
                    value={expectedReturnDate}
                    onChange={(e) => setExpectedReturnDate(e.target.value)}
                  />
                </div>

                <div className="row" style={{ alignItems: "flex-end" }}>
                  <button type="submit" disabled={loanSaving} className="btn">
                    {loanSaving ? "Guardando..." : "Crear préstamo"}
                  </button>
                </div>
              </div>

              {loanError && <div className="alert alert--error">{loanError}</div>}
            </form>
          </div>

          <div className="spacer" />

          <div className="card">
            <h2 style={{ margin: "0 0 10px 0" }}>Préstamos</h2>
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Instrumento</th>
                  <th>Beneficiario/a</th>
                  <th>Fechas</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {loans.map((loan) => (
                  <tr key={loan.id}>
                    <td>{loan.id}</td>
                    <td>{loan.instrumentId}</td>
                    <td>{loan.beneficiaryName}</td>
                    <td>
                      {loan.startDate} → {loan.expectedReturnDate}
                      {loan.returnDate ? ` (devuelto: ${loan.returnDate})` : ""}
                    </td>
                    <td>{loan.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="spacer" />

          <div className="card">
            <h2 style={{ margin: "0 0 10px 0" }}>Registrar devolución</h2>

            <form onSubmit={handleReturnLoan} className="form">
              <div className="row">
                <div className="field" style={{ minWidth: 260, flex: "1 1 260px" }}>
                  <label>Préstamo activo</label>
                  <select
                    value={returnLoanId}
                    onChange={(e) => setReturnLoanId(e.target.value)}
                  >
                    <option value="">Selecciona...</option>
                    {activeLoans.map((loan) => (
                      <option key={loan.id} value={loan.id}>
                        {loan.id} - {loan.instrumentId}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field" style={{ minWidth: 180, flex: "1 1 180px" }}>
                  <label>Fecha devolución</label>
                  <input
                    type="date"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                  />
                </div>

                <div className="row" style={{ alignItems: "flex-end" }}>
                  <button type="submit" disabled={returnSaving} className="btn">
                    {returnSaving ? "Guardando..." : "Registrar devolución"}
                  </button>
                </div>
              </div>

              {returnError && <div className="alert alert--error">{returnError}</div>}
            </form>
          </div>
        </>
      )}
    </AppLayout>
  );
}
