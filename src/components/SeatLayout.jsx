const SeatLayout = ({ ticketsData, selectedSeats, onToggleSeat }) => {
  const balconyCount = ticketsData?.balconySeats || 0;
  const middleCount = ticketsData?.middleSeats || 0;
  const lowerCount = ticketsData?.lowerSeats || 0;
  const bookedSet = new Set(ticketsData?.bookedSeats || []);
  const selectedSet = new Set(selectedSeats || []);

  const tiers = [
    {
      name: "Balcony",
      price: ticketsData?.balconySeatPrice || 0,
      start: 1,
      count: balconyCount,
    },
    {
      name: "Middle",
      price: ticketsData?.middleSeatPrice || 0,
      start: balconyCount + 1,
      count: middleCount,
    },
    {
      name: "Lower",
      price: ticketsData?.lowerSeatPrice || 0,
      start: balconyCount + middleCount + 1,
      count: lowerCount,
    },
  ];

  return (
    <div>
      <div className="text-center mb-4">
        <div className="cinema-screen" />
        <small className="text-muted-light text-uppercase tracking-wide">
          Screen This Way
        </small>
      </div>

      <div className="d-flex justify-content-center gap-4 mb-4 flex-wrap">
        <div className="d-flex align-items-center gap-2 small">
          <span
            className="d-inline-block rounded"
            style={{
              width: 18,
              height: 18,
              backgroundColor: "#112248",
              border: "1px solid rgba(255,255,255,0.25)",
            }}
          />
          <span>Available</span>
        </div>
        <div className="d-flex align-items-center gap-2 small">
          <span
            className="d-inline-block rounded"
            style={{ width: 18, height: 18, backgroundColor: "#FF1744" }}
          />
          <span>Selected</span>
        </div>
        <div className="d-flex align-items-center gap-2 small">
          <span
            className="d-inline-block rounded"
            style={{
              width: 18,
              height: 18,
              backgroundColor: "rgba(255,255,255,0.1)",
            }}
          />
          <span>Booked</span>
        </div>
      </div>

      {tiers.map((tier) => {
        if (tier.count <= 0) return null;
        const seats = Array.from(
          { length: tier.count },
          (_, index) => tier.start + index
        );

        return (
          <div key={tier.name} className="seat-tier-section">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="fw-bold mb-0">{tier.name} Class</h6>
              <span className="badge bg-danger bg-opacity-25 text-white border border-danger border-opacity-50 px-3 py-2">
                ₹{tier.price} / seat
              </span>
            </div>

            <div className="seat-grid">
              {seats.map((seatNum) => {
                const isBooked = bookedSet.has(seatNum);
                const isSelected = selectedSet.has(seatNum);
                return (
                  <button
                    key={seatNum}
                    type="button"
                    disabled={isBooked}
                    onClick={() => onToggleSeat(seatNum, tier.name, tier.price)}
                    className={`seat-btn ${isBooked ? "booked" : ""} ${
                      isSelected ? "selected" : ""
                    }`}
                    title={`${tier.name} Seat #${seatNum} - ₹${tier.price}`}
                  >
                    {seatNum}
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SeatLayout;
