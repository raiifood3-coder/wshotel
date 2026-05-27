export const openReservation = () =>
  window.dispatchEvent(new CustomEvent("ws-open-reservation"));
