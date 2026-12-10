export type NotificationItem = {
  id: string;
  title: string;
  message: string;
  isRead: boolean;
};

const notificationsEndpoint = "https://6b19d24c9db001fe3a88b5c0.mockapi.io/notifications";
const sponsorshipsEndpoint = "https://6b19d24c9db001fe3a88b5c0.mockapi.io/sponsorships";

export type SponsorshipItem = {
  id: string;
  name: string;
  subtitle?: string;
  heading?: string;
  description: string;
  websiteUrl: string;
  buttonText?: string;
  logoUrl: string;
  type: string;
  isActive: boolean;
  disclaimer?: string;
};

function isNotificationItem(value: unknown): value is NotificationItem {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "string" &&
    "title" in value &&
    typeof value.title === "string" &&
    "message" in value &&
    typeof value.message === "string" &&
    "isRead" in value &&
    typeof value.isRead === "boolean"
  );
}

function isSponsorshipItem(value: unknown): value is SponsorshipItem {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "string" &&
    "name" in value &&
    typeof value.name === "string" &&
    "description" in value &&
    typeof value.description === "string" &&
    "websiteUrl" in value &&
    typeof value.websiteUrl === "string" &&
    "logoUrl" in value &&
    typeof value.logoUrl === "string" &&
    "type" in value &&
    typeof value.type === "string" &&
    "isActive" in value &&
    typeof value.isActive === "boolean" &&
    (!("subtitle" in value) || typeof value.subtitle === "string") &&
    (!("heading" in value) || typeof value.heading === "string") &&
    (!("buttonText" in value) || typeof value.buttonText === "string") &&
    (!("disclaimer" in value) || typeof value.disclaimer === "string")
  );
}

export async function getSponsorships(): Promise<SponsorshipItem[]> {
  const response = await fetch(sponsorshipsEndpoint);
  if (!response.ok) {
    throw new Error(`Could not load sponsorships: ${response.status}`);
  }

  const data: unknown = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("Sponsorships response must be an array.");
  }

  const sponsorships: SponsorshipItem[] = [];
  for (const item of data) {
    if (!isSponsorshipItem(item)) {
      throw new Error("Sponsorships response contains an invalid item.");
    }

    sponsorships.push(item);
  }

  return sponsorships;
}

export async function getNotifications(): Promise<NotificationItem[]> {
  const response = await fetch(notificationsEndpoint);
  if (!response.ok) {
    throw new Error(`Could not load notifications: ${response.status}`);
  }

  const data: unknown = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("Notifications response must be an array.");
  }

  const notifications: NotificationItem[] = [];
  for (const item of data) {
    if (!isNotificationItem(item)) {
      throw new Error("Notifications response contains an invalid item.");
    }

    notifications.push(item);
  }

  return notifications;
}

export async function updateNotificationRead(
  notification: NotificationItem,
  isRead: boolean,
): Promise<NotificationItem> {
  const updatedNotification = { ...notification, isRead };
  const response = await fetch(
    `${notificationsEndpoint}/${encodeURIComponent(notification.id)}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedNotification),
    },
  );

  if (!response.ok) {
    throw new Error(`Could not update notification: ${response.status}`);
  }

  const data: unknown = await response.json();
  if (!isNotificationItem(data)) {
    throw new Error("Updated notification response is invalid.");
  }

  return data;
}

export async function deleteNotification(notificationId: string): Promise<void> {
  const response = await fetch(
    `${notificationsEndpoint}/${encodeURIComponent(notificationId)}`,
    { method: "DELETE" },
  );

  if (!response.ok) {
    throw new Error(`Could not delete notification: ${response.status}`);
  }
}

export async function restoreNotification(
  notification: NotificationItem,
): Promise<NotificationItem> {
  const { id: _deletedId, ...notificationToRestore } = notification;
  const response = await fetch(notificationsEndpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(notificationToRestore),
  });

  if (!response.ok) {
    throw new Error(`Could not restore notification: ${response.status}`);
  }

  const data: unknown = await response.json();
  if (!isNotificationItem(data)) {
    throw new Error("Restored notification response is invalid.");
  }

  return data;
}
