import { useEffect, useState, type FormEvent } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Trash2,
  X,
} from 'lucide-react';
import {
  BOOKING_SERVICES,
  TIME_SLOTS,
  type BookingRecord,
} from '../data/neroData';

interface BookingModalProps {
  isOpen: boolean;
  initialService?: string;
  initialNote?: string;
  bookings: BookingRecord[];
  onClose: () => void;
  onSaveBooking: (record: BookingRecord) => void;
  onDeleteBooking: (id: string) => void;
  onToast: (message: string) => void;
}

function getTodayDateString() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function BookingModal({
  isOpen,
  initialService,
  initialNote,
  bookings,
  onClose,
  onSaveBooking,
  onDeleteBooking,
  onToast,
}: BookingModalProps) {
  const [tab, setTab] = useState<'form' | 'history'>('form');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(BOOKING_SERVICES[0]);
  const [date, setDate] = useState(getTodayDateString());
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[2]);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<BookingRecord | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setTab('form');
    setConfirmed(null);
    setError('');
    setCopiedId(null);
    if (initialService) setService(initialService);
    if (initialNote !== undefined) setNote(initialNote);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, initialService, initialNote, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Mohon masukkan nama lengkap Anda.');
      return;
    }
    const cleanPhone = phone.replace(/[^\d+]/g, '');
    if (cleanPhone.length < 9) {
      setError('Mohon masukkan nomor telepon/WhatsApp yang valid.');
      return;
    }

    const code = `NR-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const record: BookingRecord = {
      id: code,
      name: name.trim(),
      phone: cleanPhone,
      service,
      date,
      timeSlot,
      note: note.trim(),
      promoCode: 'DISKON15',
      createdAt: new Date().toISOString(),
    };

    onSaveBooking(record);
    setConfirmed(record);
    setError('');
  };

  const formatDateDisplay = (isoDate: string) => {
    const parsed = new Date(`${isoDate}T00:00:00`);
    if (Number.isNaN(parsed.getTime())) return isoDate;
    return parsed.toLocaleDateString('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const buildBookingSummary = (b: BookingRecord) =>
    `Jadwal NERO Optik (${b.id}):\n- Nama: ${b.name}\n- Layanan: ${b.service}\n- Tanggal: ${formatDateDisplay(b.date)}\n- Jam: ${b.timeSlot} WIB\n- No. HP: ${b.phone}${b.note ? `\n- Catatan: ${b.note}` : ''}\n- Kode Promo: ${b.promoCode} (Diskon 15%*)`;

  const handleCopySummary = async (b: BookingRecord) => {
    try {
      await navigator.clipboard.writeText(buildBookingSummary(b));
      setCopiedId(b.id);
      onToast('Ringkasan jadwal disalin');
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      onToast('Tidak dapat menyalin ringkasan jadwal');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-secondary/65 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div
        className="animate-modal-in bg-surface rounded-[20px] border border-outline shadow-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 pt-6 pb-4 border-b border-outline flex items-start justify-between gap-4">
          <div>
            <h2
              id="booking-modal-title"
              className="font-headline text-[22px] font-bold text-secondary"
            >
              Jadwalkan Pemeriksaan Mata
            </h2>
            <p className="text-[13px] text-on-surface-variant mt-0.5">
              Pilih tanggal dan sesi kunjungan Anda — promo diskon 15%* berlaku di outlet.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup form penjadwalan"
            className="w-9 h-9 rounded-full bg-surface-low border border-outline flex items-center justify-center text-on-surface-variant hover:text-secondary hover:bg-surface-container transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Switcher when bookings exist */}
        {bookings.length > 0 && !confirmed && (
          <div className="px-6 pt-4">
            <div className="inline-flex p-1 bg-surface-low border border-outline rounded-full gap-1">
              <button
                type="button"
                onClick={() => setTab('form')}
                className={`px-4 py-1.5 rounded-full text-[12px] font-semibold transition-colors ${
                  tab === 'form'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-secondary'
                }`}
              >
                Buat Jadwal Baru
              </button>
              <button
                type="button"
                onClick={() => setTab('history')}
                className={`px-4 py-1.5 rounded-full text-[12px] font-semibold transition-colors tabular-nums ${
                  tab === 'history'
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-secondary'
                }`}
              >
                Jadwal Saya ({bookings.length})
              </button>
            </div>
          </div>
        )}

        <div className="p-6">
          {confirmed ? (
            <div className="flex flex-col items-center text-center gap-5 py-2">
              <div className="w-14 h-14 rounded-full bg-whatsapp/12 text-whatsapp flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" strokeWidth={2} />
              </div>

              <div>
                <p className="text-[12px] font-semibold text-primary tabular-nums">
                  Kode Booking {confirmed.id}
                </p>
                <h3 className="font-headline text-[20px] font-bold text-secondary mt-1">
                  Jadwal Berhasil Disimpan
                </h3>
                <p className="text-[13px] text-on-surface-variant mt-1">
                  Tunjukkan kode booking ini saat berkunjung ke outlet NERO Optik.
                </p>
              </div>

              <div className="w-full bg-surface-low border border-outline rounded-[14px] p-4 text-left flex flex-col gap-2 text-[13px]">
                <div className="flex justify-between gap-4">
                  <span className="text-muted">Nama</span>
                  <span className="font-semibold text-secondary text-right">{confirmed.name}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-muted">Layanan</span>
                  <span className="font-semibold text-secondary text-right">{confirmed.service}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-muted">Jadwal</span>
                  <span className="font-semibold text-secondary text-right tabular-nums">
                    {formatDateDisplay(confirmed.date)} · {confirmed.timeSlot} WIB
                  </span>
                </div>
                {confirmed.note && (
                  <div className="flex justify-between gap-4 pt-1 border-t border-outline/70">
                    <span className="text-muted">Catatan</span>
                    <span className="text-on-surface-variant text-right">{confirmed.note}</span>
                  </div>
                )}
              </div>

              <div className="w-full flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => handleCopySummary(confirmed)}
                  className="flex-1 inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-secondary rounded-full px-5 py-3 text-[14px] font-semibold transition-colors"
                >
                  {copiedId === confirmed.id ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Ringkasan Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Salin Ringkasan Jadwal</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center justify-center bg-surface-low text-secondary border border-outline hover:bg-surface-container rounded-full px-6 py-3 text-[14px] font-semibold transition-colors"
                >
                  Selesai
                </button>
              </div>
            </div>
          ) : tab === 'history' ? (
            <div className="flex flex-col gap-3">
              {bookings.map((b) => (
                <div
                  key={b.id}
                  className="bg-surface-low border border-outline rounded-[14px] p-4 flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[12px] font-semibold text-primary tabular-nums">
                        {b.id} · {b.promoCode}
                      </p>
                      <h4 className="text-[15px] font-bold text-secondary mt-0.5">
                        {b.service}
                      </h4>
                      <p className="text-[12px] text-on-surface-variant mt-1 tabular-nums">
                        {b.name} · {formatDateDisplay(b.date)}, {b.timeSlot} WIB
                      </p>
                      {b.note && (
                        <p className="text-[12px] text-muted mt-1">{b.note}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteBooking(b.id)}
                      aria-label={`Hapus jadwal ${b.id}`}
                      className="p-2 rounded-lg text-muted hover:text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center justify-end">
                    <button
                      type="button"
                      onClick={() => handleCopySummary(b)}
                      className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-primary hover:text-secondary transition-colors"
                    >
                      {copiedId === b.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-whatsapp" />
                          <span>Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Salin ringkasan</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="booking-name"
                    className="text-[13px] font-semibold text-secondary"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Budi Santoso"
                    className="w-full rounded-[10px] border border-outline bg-surface px-3.5 py-2.5 text-[14px] text-secondary placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="booking-phone"
                    className="text-[13px] font-semibold text-secondary"
                  >
                    Nomor HP / Kontak
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0812xxxxxxxx"
                    className="w-full rounded-[10px] border border-outline bg-surface px-3.5 py-2.5 text-[14px] text-secondary placeholder:text-muted tabular-nums focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="booking-service"
                  className="text-[13px] font-semibold text-secondary"
                >
                  Pilih Layanan
                </label>
                <select
                  id="booking-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full rounded-[10px] border border-outline bg-surface px-3.5 py-2.5 text-[14px] text-secondary focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  {BOOKING_SERVICES.map((svc) => (
                    <option key={svc} value={svc}>
                      {svc}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="booking-date"
                    className="text-[13px] font-semibold text-secondary flex items-center gap-1.5"
                  >
                    <Calendar className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                    Tanggal Kunjungan
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min={getTodayDateString()}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-[10px] border border-outline bg-surface px-3.5 py-2.5 text-[14px] text-secondary tabular-nums focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="text-[13px] font-semibold text-secondary flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                    Pilih Sesi (WIB)
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {TIME_SLOTS.map((slot) => {
                      const active = slot === timeSlot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTimeSlot(slot)}
                          className={`py-2 rounded-[8px] text-[12px] font-semibold tabular-nums border transition-colors ${
                            active
                              ? 'bg-primary text-on-primary border-primary'
                              : 'bg-surface-low text-on-surface-variant border-outline hover:border-outline-strong hover:text-secondary'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="booking-note"
                  className="text-[13px] font-semibold text-secondary"
                >
                  Catatan Tambahan <span className="font-normal text-muted">(opsional)</span>
                </label>
                <textarea
                  id="booking-note"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Contoh: Ingin mencoba Frame Porsche dan cek minus silinder"
                  className="w-full rounded-[10px] border border-outline bg-surface px-3.5 py-2 text-[14px] text-secondary placeholder:text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-[13px] font-medium text-red-700 bg-red-50 border border-red-200 rounded-[10px] px-3.5 py-2"
                >
                  {error}
                </p>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-primary text-on-primary hover:bg-secondary rounded-full px-6 py-3 text-[14px] font-semibold transition-colors"
                >
                  <span>Simpan Jadwal Cek Mata</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
