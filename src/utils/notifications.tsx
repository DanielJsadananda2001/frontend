export const registerPushNotifications = async () => {
    if (!("serviceWorker" in navigator)) {
      console.log("Service Worker not supported in this browser.");
      return;
    }
  
    try {
      // Register the service worker
      const registration = await navigator.serviceWorker.register("/sw.js");
      
      // Request permission for notifications
      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        console.log("Notification permission denied.");
        return;
      }
  
      // Subscribe to push notifications
      const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: "BDBTLSUU6rMoPrnz-vv08AvRnnzqibDwu4uxpYmPKjsM9P2Sb4IZwYm2JoDwF9vRC6NjcIT-86Xf7Ou-1yBXJ_Y",
      });
  
      return subscription;
    } catch (error) {
      console.error("Error registering push notifications:", error);
    }
  };
  