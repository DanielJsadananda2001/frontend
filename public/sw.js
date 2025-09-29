let studentIDs = []; // Store multiple student IDs in memory

// Listen for messages from the main thread
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SET_STUDENT_IDS") {
    studentIDs = event.data.studentIDs || [];
    console.log("🔐 Student IDs received in Service Worker:", studentIDs);
  }
});

// Push notification event
self.addEventListener("push", (event) => {
  const data = event.data ? event.data.json() : {};

  console.log("🔔 Push notification received!");
  console.log("📦 Stored studentIDs in Service Worker:", studentIDs);
  console.log("📬 StudentID from push payload:", data.studentID);

  // Check if the studentID from payload exists in stored IDs
  if (!studentIDs.length || !studentIDs.includes(data.studentID)) {
    console.warn("❌ Student ID mismatch or missing. Notification not shown.");
    return;
  }

  event.waitUntil(
    self.registration.showNotification(data.title || "Notification", {
      body: data.message || "New message received.",
      icon: "/icon.png",
      badge: "/badge.png",
    })
  );
});

// Handle Notification Click
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window" }).then((clientList) => {
      if (clientList.length > 0) {
        clientList[0].focus();
      } else {
        clients.openWindow("/notifications");
      }
    })
  );
});
