export async function handleDeviceStatusMessage(
  topic: string,
  message: string
) {
  const serial = topic.split("/")[3];

  if (!serial) return;

  if (message === "online") {
    return;
  }

  if (message === "offline") {
    return;
  }
}
