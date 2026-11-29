import { weddingData } from '../data/weddingInfo';

export function getGoogleCalendarUrl(): string {
  // 17 Dec 2026: 11:00 GMT+7 = 04:00 UTC -> 14:30 GMT+7 = 07:30 UTC
  const startStr = '20261217T040000Z';
  const endStr = '20261217T073000Z';
  const { event, couple } = weddingData;

  const title = encodeURIComponent(
    `Lễ Thành Hôn: ${couple.groom.shortName} & ${couple.bride.shortName}`
  );
  const details = encodeURIComponent(
    `Trân trọng kính mời tham dự lễ cưới của ${couple.groom.shortName} & ${couple.bride.shortName}!\nThời gian: ${event.fullDateStr}\nĐịa điểm: ${event.venueName} - ${event.address}`
  );
  const location = encodeURIComponent(`${event.venueName}, ${event.address}`);

  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startStr}/${endStr}&details=${details}&location=${location}`;
}
