export function buildNotificationMessage(highMatchCount: number) {
  return `You have ${highMatchCount} new high-match jobs today.`;
}

export async function notifyHighMatchJobs(highMatchCount: number) {
  if (highMatchCount === 0) return { sent: false };

  return {
    sent: true,
    message: buildNotificationMessage(highMatchCount)
  };
}
